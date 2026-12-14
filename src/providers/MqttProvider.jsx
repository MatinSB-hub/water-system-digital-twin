import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import mqtt from "mqtt";

const MqttContext = createContext(null);

export const MqttProvider = ({ children }) => {
  const [client, setClient] = useState(null);
  const [connectionState, setConnectionState] =
    useState("connecting");

  useEffect(() => {
    const brokerUrl = import.meta.env.VITE_MQTT_URL;

    if (!brokerUrl) {
      setConnectionState("disabled");
      return;
    }

    console.info("MQTT: starting connection...");

    const mqttClient = mqtt.connect(brokerUrl, {
      protocolVersion: 5,

      clean: true,
      connectTimeout: 15000,
      reconnectPeriod: 5000,
      keepalive: 30,

      clientId: `water-dashboard-${Math.random()
        .toString(16)
        .slice(2, 10)}`,
    });

    const handleConnect = (packet) => {
      console.info("MQTT: connected successfully", packet);
      setConnectionState("connected");
    };

    const handleReconnect = () => {
      console.info("MQTT: reconnecting...");
      setConnectionState("reconnecting");
    };

    const handleOffline = () => {
      console.warn("MQTT: client is offline");
      setConnectionState("disconnected");
    };

    const handleClose = () => {
      console.warn("MQTT: connection closed");
      setConnectionState("disconnected");
    };

    const handleError = (error) => {
      console.error("MQTT ERROR:", error);
    };

    mqttClient.on("connect", handleConnect);
    mqttClient.on("reconnect", handleReconnect);
    mqttClient.on("offline", handleOffline);
    mqttClient.on("close", handleClose);
    mqttClient.on("error", handleError);

    setClient(mqttClient);

    return () => {
      mqttClient.removeListener("connect", handleConnect);
      mqttClient.removeListener("reconnect", handleReconnect);
      mqttClient.removeListener("offline", handleOffline);
      mqttClient.removeListener("close", handleClose);
      mqttClient.removeListener("error", handleError);

      mqttClient.end(true);
    };
  }, []);

  return (
    <MqttContext.Provider value={{ client, connectionState }}>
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