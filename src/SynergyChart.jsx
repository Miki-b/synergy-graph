import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { time: "0h", cjc: 0, ipa: 0, combined: 0 },
  { time: "0.5h", cjc: 20, ipa: 65, combined: 85 },
  { time: "1h", cjc: 45, ipa: 90, combined: 100 },
  { time: "2h", cjc: 70, ipa: 60, combined: 95 },
  { time: "3h", cjc: 85, ipa: 35, combined: 92 },
  { time: "4h", cjc: 80, ipa: 18, combined: 88 },
  { time: "6h", cjc: 65, ipa: 8, combined: 75 },
  { time: "8h", cjc: 50, ipa: 3, combined: 60 },
  { time: "12h", cjc: 30, ipa: 0, combined: 38 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl p-3 shadow-xl">
        <p className="text-sm font-semibold text-slate-700 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-700">{entry.name}:</span>
            <span className="font-semibold text-slate-900">{entry.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function SynergyChart() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id="gradCjc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradIpa" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradCombined" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#334155" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#334155" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 13, fill: "#475569" }}
            tickLine={false}
            axisLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            tick={{ fontSize: 13, fill: "#475569" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={10}
            wrapperStyle={{ fontSize: 14, paddingTop: 12 }}
          />
          <Area
            type="monotone"
            dataKey="ipa"
            name="Ipamorelin (Acute Pulse)"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#gradIpa)"
          />
          <Area
            type="monotone"
            dataKey="cjc"
            name="CJC-1295 (Sustained Release)"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#gradCjc)"
          />
          <Area
            type="monotone"
            dataKey="combined"
            name="Combined Synergy"
            stroke="#334155"
            strokeWidth={2.5}
            fill="url(#gradCombined)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}