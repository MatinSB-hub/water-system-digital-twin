import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useMqtt } from "../providers/MqttProvider";

export const useDeviceTelemetry = (serial) => {
  const { client, connectionState } = useMqtt();
  const queryClient = useQueryClient();

  const telemetryKey = ["telemetry", serial];
  const statusKey = ["device-status", serial];

  const { data: telemetry } = useQuery({
    queryKey: telemetryKey,
    queryFn: async () => null,
    enabled: false,
  });

  const { data: deviceStatus } = useQuery({
    queryKey: statusKey,
    queryFn: async () => null,
    enabled: false,
  });

  useEffect(() => {
    if (!client || !serial || !client.connected) {
      return;
    }

    const telemetryTopic = `fleet/${serial}/telemetry`;
    const statusTopic = `fleet/${serial}/status`;

    const topics = [telemetryTopic, statusTopic];

    client.subscribe(topics, (error) => {
      if (error) {
        console.error("MQTT subscribe error:", error);
      }
    });

    const handleMessage = (topic, payload) => {
      try {
        const message = JSON.parse(payload.toString());

        if (topic === telemetryTopic) {
          queryClient.setQueryData(telemetryKey, (previousData) => ({
            ...previousData,
            ...message,
            receivedAt: Date.now(),
          }));
        }

        if (topic === statusTopic) {
          queryClient.setQueryData(statusKey, {
            ...message,
            receivedAt: Date.now(),
          });
        }
      } catch (error) {
        console.error("Invalid MQTT message:", error);
      }
    };

    client.on("message", handleMessage);

    return () => {
      client.removeListener("message", handleMessage);

      if (client.connected) {
        client.unsubscribe(topics);
      }
    };
  }, [client, serial, queryClient, connectionState]);

  return {
    telemetry,
    deviceStatus,
    connectionState,
  };
};
