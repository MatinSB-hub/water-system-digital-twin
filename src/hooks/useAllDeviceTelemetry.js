
import { useEffect, useState } from "react";
import { useMqtt } from "../providers/MqttProvider";

const MAX_HISTORY = 60;
const TELEMETRY_TOPIC = "fleet/+/telemetry";

export default function useAllDeviceTelemetry() {
  const { client, connectionState } = useMqtt();

  const [feed, setFeed] = useState({
    historyBySerial: {},
    latestSerial: null,
  });

  useEffect(() => {
    if (
      !client ||
      !client.connected ||
      connectionState !== "connected"
    ) {
      return;
    }

    const handleMessage = (topic, payload) => {
      try {
        const match = topic.match(
          /^fleet\/([^/]+)\/telemetry$/
        );

        if (!match) return;

        const serial = match[1];
        const message = JSON.parse(payload.toString());

        if (message.type !== "water_meter") return;

        const metrics = message.metrics ?? message;

        const flow = Number(metrics.flow_lpm);
        const pressure = Number(metrics.pressure_bar);
        const totalLiters = Number(metrics.total_liters);

        if (
          !Number.isFinite(flow) ||
          !Number.isFinite(pressure)
        ) {
          return;
        }

        const recordedAt = Date.parse(message.recorded_at);
        const timestamp = Number.isFinite(recordedAt)
          ? recordedAt
          : Date.now();

        const newPoint = {
          timestamp,
          time: new Date(timestamp).toLocaleTimeString(
            "en-US",
            {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }
          ),
          flow,
          pressure,
          totalLiters: Number.isFinite(totalLiters)
            ? totalLiters
            : null,
        };

        setFeed((previous) => {
          const previousHistory =
            previous.historyBySerial[serial] ?? [];

          const updatedHistory = [
            ...previousHistory,
            newPoint,
          ].slice(-MAX_HISTORY);

          return {
            historyBySerial: {
              ...previous.historyBySerial,
              [serial]: updatedHistory,
            },
            latestSerial: serial,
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
        console.info("Telemetry subscription ready");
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
