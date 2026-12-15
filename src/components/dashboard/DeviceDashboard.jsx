
import { useMemo, useState } from "react";

import { useDevices } from "../../hooks/useDevices";
import useAllDeviceTelemetry from "../../hooks/useAllDeviceTelemetry";
import { useMqtt } from "../../providers/MqttProvider";

import DeviceMonitor from "./DeviceMonitor";
import TelemetryCharts from "./TelemetryCharts";

const EXCLUDED_DEVICE_ID = 84;

export default function DeviceDashboard() {
  const [showMonitor, setShowMonitor] = useState(true);
  const [showCharts, setShowCharts] = useState(true);

  const {
    data: devices,
    isLoading,
    isError,
    error,
  } = useDevices();

  const { connectionState } = useMqtt();

  const device = useMemo(() => {
    if (!Array.isArray(devices)) return null;

    const waterMeters = devices.filter(
      (item) =>
        item.type === "water_meter" &&
        Number(item.id) !== EXCLUDED_DEVICE_ID
    );

    return (
      waterMeters.sort(
        (a, b) =>
          new Date(b.last_seen_at || 0).getTime() -
          new Date(a.last_seen_at || 0).getTime()
      )[0] ?? null
    );
  }, [devices]);

  const { historyBySerial, latestSerial } =
    useAllDeviceTelemetry();

  const chartHistory = latestSerial
    ? historyBySerial[latestSerial] ?? []
    : [];

  return (
    <>
      {/* Floating Controls */}
      <div className="fixed right-5 top-5 z-50 flex items-center gap-2">
        <button
          onClick={() => setShowMonitor((prev) => !prev)}
          className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur-xl transition ${
            showMonitor
              ? "border-cyan-400/40 bg-cyan-500/20 text-cyan-300"
              : "border-white/10 bg-slate-950/90 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <span>Device Info</span>
          {showMonitor ? "−" : "+"}
        </button>

        <button
          onClick={() => setShowCharts((prev) => !prev)}
          className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur-xl transition ${
            showCharts
              ? "border-cyan-400/40 bg-cyan-500/20 text-cyan-300"
              : "border-white/10 bg-slate-950/90 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <span>Telemetry</span>
          {showCharts ? "−" : "+"}
        </button>
      </div>

      {/* Device Information */}
      {showMonitor && (
        <DeviceMonitor
          device={device}
          isLoading={isLoading}
          isError={isError}
          error={error}
          telemetry={null}
          deviceStatus={null}
          connectionState={connectionState}
        />
      )}

      {/* Telemetry Charts */}
      {showCharts && (
        <div className="fixed bottom-5 right-5 z-30 w-[min(760px,calc(100vw-2.5rem))] max-h-[65vh] overflow-y-auto rounded-2xl scrollbar-none">
          <TelemetryCharts
            history={chartHistory}
            serial={latestSerial}
          />
        </div>
      )}
    </>
  );
}
