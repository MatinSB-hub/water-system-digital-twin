import { useDeviceTelemetry } from "../../hooks/useDeviceTelemetry";

const DEVICE_SERIAL = "WM5-FFCP4P";

const connectionLabels = {
  connected: "Connected",
  connecting: "Connecting...",
  reconnecting: "Reconnecting...",
  disconnected: "Disconnected",
  disabled: "Disabled",
};

function Metric({ label, value, unit }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
      <p className="text-xs text-slate-400">{label}</p>

      <p className="mt-2 text-xl font-semibold text-white">
        {value ?? "--"}
        {value != null && (
          <span className="ml-1 text-xs text-slate-400">{unit}</span>
        )}
      </p>
    </div>
  );
}

export default function DeviceMonitor() {
  const { telemetry, deviceStatus, connectionState } =
    useDeviceTelemetry(DEVICE_SERIAL);

  const isConnected = connectionState === "connected";

  return (
    <div className="absolute left-5 top-5 z-20 w-80 rounded-2xl border border-white/10 bg-slate-950/90 p-4 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">WATER SYSTEM</p>

          <h2 className="mt-1 text-base font-semibold text-white">
            Device Monitor
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5">
          <span
            className={`h-2 w-2 rounded-full ${
              isConnected ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />

          <span className="text-xs text-slate-300">
            {connectionLabels[connectionState]}
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <p className="text-xs text-slate-400">DEVICE SERIAL</p>

        <p className="mt-1 text-sm font-medium text-white">{DEVICE_SERIAL}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Metric label="Water Flow" value={telemetry?.flow_lpm} unit="L/min" />

        <Metric label="Pressure" value={telemetry?.pressure_bar} unit="bar" />

        <Metric label="Total Volume" value={telemetry?.total_liters} unit="L" />

        <Metric
          label="Device Status"
          value={deviceStatus?.status ?? deviceStatus?.state ?? "--"}
        />
      </div>

      <p className="mt-4 text-[10px] text-slate-500">
        {telemetry?.receivedAt
          ? `Last update: ${new Date(
              telemetry.receivedAt,
            ).toLocaleTimeString()}`
          : "Waiting for telemetry data..."}
      </p>
    </div>
  );
}
