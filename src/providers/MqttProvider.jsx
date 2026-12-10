import { createContext, useContext, useEffect, useState } from "react";

import mqtt from "mqtt";

const MqttContext = createContext(null);

export const MqttProvider = ({ children }) => {
  const [client, setClient] = useState(null);
  const [connectionState, setConnectionState] = useState("disconnected");

  useEffect(() => {
    const brokerUrl = import.meta.env.VITE_MQTT_URL;

    if (!brokerUrl) {
      setConnectionState("disabled");
      return;
    }

    setConnectionState("connecting");

    const mqttClient = mqtt.connect(brokerUrl, {
      username: import.meta.env.VITE_MQTT_USERNAME || undefined,
      password: import.meta.env.VITE_MQTT_PASSWORD || undefined,

      clientId: `water-dashboard-${Math.random().toString(16).slice(2, 10)}`,

      clean: true,
      connectTimeout: 10000,
      reconnectPeriod: 3000,
      keepalive: 30,
    });

    mqttClient.on("connect", () => {
      setConnectionState("connected");
    });

    mqttClient.on("reconnect", () => {
      setConnectionState("reconnecting");
    });

    mqttClient.on("offline", () => {
      setConnectionState("disconnected");
    });

    mqttClient.on("close", () => {
      setConnectionState("disconnected");
    });

    mqttClient.on("error", (error) => {
      console.error("MQTT connection error:", error);
    });

    setClient(mqttClient);

    return () => {
      mqttClient.end(true);
      setClient(null);
    };
  }, []);

  return (
    <MqttContext.Provider
      value={{
        client,
        connectionState,
      }}
    >
      {children}
    </MqttContext.Provider>
  );
};

export const useMqtt = () => {
  const context = useContext(MqttContext);

  if (!context) {
    throw new Error("useMqtt must be used inside MqttProvider");
  }

  return context;
};
