
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function ChartCard({ title, data, dataKey, unit }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/90 p-4">
      <h3 className="mb-4 text-sm font-semibold text-slate-200">
        {title}
      </h3>

      <div className="h-48">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Waiting for telemetry...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid
                stroke="#334155"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="time"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                minTickGap={25}
              />

              <YAxis
                width={45}
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                formatter={(value) => [
                  `${value} ${unit}`,
                  title,
                ]}
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />

              <Line
                type="monotone"
                dataKey={dataKey}
                stroke="#38bdf8"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default function TelemetryCharts({
  history = [],
  serial,
}) {
  const latest = history[history.length - 1];

  return (
    <section className="w-full rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-white shadow-2xl backdrop-blur-xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold">
            Water Telemetry
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Device: {serial || "Waiting for device"}
          </p>
        </div>

        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          {history.length} samples
        </span>
      </div>

      {latest && (
        <div className="mb-4 grid grid-cols-3 gap-3">
          <div className="rounded-lg bg-slate-800/80 p-3">
            <p className="text-xs text-slate-400">Flow</p>
            <p className="mt-1 text-lg font-bold">
              {latest.flow}
              <span className="ml-1 text-xs font-normal text-slate-400">
                L/min
              </span>
            </p>
          </div>

          <div className="rounded-lg bg-slate-800/80 p-3">
            <p className="text-xs text-slate-400">Pressure</p>
            <p className="mt-1 text-lg font-bold">
              {latest.pressure}
              <span className="ml-1 text-xs font-normal text-slate-400">
                bar
              </span>
            </p>
          </div>

          <div className="rounded-lg bg-slate-800/80 p-3">
            <p className="text-xs text-slate-400">Total</p>
            <p className="mt-1 text-lg font-bold">
              {latest.totalLiters?.toLocaleString() ?? "—"}
              <span className="ml-1 text-xs font-normal text-slate-400">
                L
              </span>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Flow Rate"
          data={history}
          dataKey="flow"
          unit="L/min"
        />

        <ChartCard
          title="Pressure"
          data={history}
          dataKey="pressure"
          unit="bar"
        />
      </div>

      {!latest && (
        <p className="mt-3 text-center text-xs text-slate-500">
          Waiting for valid water meter telemetry...
        </p>
      )}
    </section>
  );
}
