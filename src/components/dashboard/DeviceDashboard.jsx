import { useMemo } from "react";

import { useDevices } from "../../hooks/useDevices";
import useAllDeviceTelemetry from "../../hooks/useAllDeviceTelemetry";

import DeviceMonitor from "./DeviceMonitor";
import TelemetryCharts from "./TelemetryCharts";

import { useMqtt } from "../../providers/MqttProvider";

const EXCLUDED_DEVICE_ID = 84;

export default function DeviceDashboard() {
  const { data: devices, isLoading, isError, error } = useDevices();

  const { connectionState } = useMqtt();

  const device = useMemo(() => {
    if (!Array.isArray(devices)) return null;

    const waterMeters = devices.filter(
      (item) =>
        item.type === "water_meter" && Number(item.id) !== EXCLUDED_DEVICE_ID,
    );

    return (
      waterMeters.sort(
        (a, b) =>
          new Date(b.last_seen_at || 0).getTime() -
          new Date(a.last_seen_at || 0).getTime(),
      )[0] ?? null
    );
  }, [devices]);

  const { historyBySerial, latestSerial } = useAllDeviceTelemetry();

  const chartHistory = latestSerial
    ? (historyBySerial[latestSerial] ?? [])
    : [];

  return (
    <>
      <DeviceMonitor
        device={device}
        isLoading={isLoading}
        isError={isError}
        error={error}
        telemetry={null}
        deviceStatus={null}
        connectionState={connectionState}
      />

      <div className="absolute bottom-5 left-5 right-5 z-20">
        <TelemetryCharts history={chartHistory} serial={latestSerial} />
      </div>
    </>
  );
}
