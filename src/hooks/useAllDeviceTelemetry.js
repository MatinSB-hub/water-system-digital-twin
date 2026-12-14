import { useEffect, useState } from "react";
import { useMqtt } from "../providers/MqttProvider";

const MAX_HISTORY = 60;
const TARGET_SERIAL = "WM5-NY5C7A";
const TELEMETRY_TOPIC = "fleet/+/telemetry";

export default function useAllDeviceTelemetry() {
  const { client, connectionState } = useMqtt();

  const [feed, setFeed] = useState({
    historyBySerial: {},
    latestSerial: null,
  });

  useEffect(() => {
    if (!client || !client.connected || connectionState !== "connected") {
      return;
    }

    const handleMessage = (topic, payload) => {
      try {
        const match = topic.match(/^fleet\/([^/]+)\/telemetry$/);

        if (!match || match[1] !== TARGET_SERIAL) return;

        const message = JSON.parse(payload.toString());
        const metrics = message.metrics ?? message;

        const flow = Number(metrics.flow_lpm);
        const pressure = Number(metrics.pressure_bar);
        const totalLiters = Number(metrics.total_liters);

        if (!Number.isFinite(flow) || !Number.isFinite(pressure)) {
          return;
        }

        const parsedTime = Date.parse(message.recorded_at);
        const timestamp = Number.isFinite(parsedTime) ? parsedTime : Date.now();

        const newPoint = {
          timestamp,
          time: new Date(timestamp).toLocaleTimeString(),
          flow,
          pressure,
          totalLiters: Number.isFinite(totalLiters) ? totalLiters : null,
        };

        setFeed((previous) => {
          const oldHistory = previous.historyBySerial[TARGET_SERIAL] ?? [];

          const newHistory = [...oldHistory, newPoint].slice(-MAX_HISTORY);

          console.log(`📊 ${TARGET_SERIAL} - Updated History:`, newHistory);

          return {
            historyBySerial: {
              ...previous.historyBySerial,
              [TARGET_SERIAL]: newHistory,
            },
            latestSerial: TARGET_SERIAL,
          };
        });
      } catch (error) {
        console.error("Telemetry parsing error:", error);
      }
    };

    client.on("message", handleMessage);

    client.subscribe(TELEMETRY_TOPIC, (error) => {
      if (error) {
        console.error("Telemetry subscribe error:", error);
      } else {
        console.info(`Subscribed to ${TELEMETRY_TOPIC}`);
      }
    });

    return () => {
      client.removeListener("message", handleMessage);

      if (client.connected) {
        client.unsubscribe(TELEMETRY_TOPIC);
      }
    };
  }, [client, connectionState]);

  return feed;
}
