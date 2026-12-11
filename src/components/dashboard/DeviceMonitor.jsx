import { useDevice } from "../../hooks/useDevice";
import { useDeviceTelemetry } from "../../hooks/useDeviceTelemetry";

const DEVICE_ID = 84;
const FALLBACK_SERIAL = "WM5-FFCP4P";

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

      <p className="mt-2 break-words text-xl font-semibold text-white">
        {value ?? "--"}

        {value != null && unit && (
          <span className="ml-1 text-xs font-normal text-slate-400">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
}

function DeviceMonitor() {
  const {
    data: device,
    isLoading,
    isError,
    error,
  } = useDevice(DEVICE_ID);

  const serial = device?.serial || FALLBACK_SERIAL;

  const {
    telemetry,
    deviceStatus,
    connectionState,
  } = useDeviceTelemetry(serial);

  const isConnected = connectionState === "connected";

  const status =
    deviceStatus?.status ??
    deviceStatus?.state ??
    "--";

  return (
    <div className="absolute left-5 top-30 z-20 w-[340px] max-w-[calc(100vw-40px)] rounded-2xl border border-white/10 bg-slate-950/90 p-4 shadow-2xl backdrop-blur-xl">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-slate-500">
            WATER SYSTEM
          </p>

          <h2 className="mt-1 text-base font-semibold text-white">
            Device Monitor
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-full bg-white/5 px-3 py-1.5">
          <span
            className={`h-2 w-2 rounded-full ${
              isConnected
                ? "bg-emerald-400"
                : "bg-amber-400"
            }`}
          />

          <span className="text-xs text-slate-300">
            {connectionLabels[connectionState]}
          </span>
        </div>
      </div>

      {/* Device Information */}
      <div className="mt-4 space-y-3 border-t border-white/10 pt-4">

        {isLoading ? (
          <p className="text-sm text-slate-400">
            Loading device information...
          </p>
        ) : isError ? (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3">
            <p className="text-sm font-medium text-red-400">
              API request failed
            </p>

            <p className="mt-1 text-xs text-red-300/70">
              {error?.message || "Unable to load device information"}
            </p>
          </div>
        ) : (
          <>
            <div>
              <p className="text-xs text-slate-500">
                DEVICE NAME
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                {device?.name || "Unknown device"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-slate-500">
                  DEVICE ID
                </p>

                <p className="mt-1 text-sm text-white">
                  {device?.id ?? DEVICE_ID}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  DEVICE MODEL
                </p>

                <p className="mt-1 text-sm text-white">
                  {device?.model || "--"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-500">
                SERIAL NUMBER
              </p>

              <p className="mt-1 text-sm text-white">
                {serial}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Telemetry */}
      <div className="mt-4 border-t border-white/10 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-medium tracking-wider text-slate-400">
            LIVE TELEMETRY
          </p>

          <span className="text-[10px] text-slate-500">
            MQTT
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Metric
            label="Water Flow"
            value={telemetry?.flow_lpm}
            unit="L/min"
          />

          <Metric
            label="Pressure"
            value={telemetry?.pressure_bar}
            unit="bar"
          />

          <Metric
            label="Total Volume"
            value={telemetry?.total_liters}
            unit="L"
          />

          <Metric
            label="Device Status"
            value={status}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            API Status
          </span>

          <span
            className={`text-xs ${
              isError
                ? "text-red-400"
                : isLoading
                  ? "text-amber-400"
                  : "text-emerald-400"
            }`}
          >
            {isError
              ? "Error"
              : isLoading
                ? "Loading"
                : "Loaded"}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Last MQTT Update
          </span>

          <span className="text-xs text-slate-300">
            {telemetry?.receivedAt
              ? new Date(
                  telemetry.receivedAt
                ).toLocaleTimeString()
              : "--"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default DeviceMonitor;