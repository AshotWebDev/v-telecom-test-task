import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { areaChartData } from "@/data/chartsData";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function AreaChartCard() {
  return (
    <div className="bg-white dark:bg-[#2A3142] rounded-md p-8 shadow-sm h-full transition-colors duration-300">
      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-6">Email Sent</h3>

      <div className="flex justify-between max-w-3xl mb-8">
        <div>
          <div className="text-xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100">$89425</div>
          <div className="text-sm text-gray-500 dark:text-gray-300">Marketplace</div>
        </div>
        <div>
          <div className="text-xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100">$56210</div>
          <div className="text-sm text-gray-500 dark:text-gray-300">Total Income</div>
        </div>
        <div>
          <div className="text-xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100">$8974</div>
          <div className="text-sm text-gray-500 dark:text-gray-300">Last Month</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={areaChartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gray" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ddd6fe" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#ddd6fe" stopOpacity={0.2} />
            </linearGradient>
            <linearGradient id="purple" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity={0.25} />
            </linearGradient>
            <linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity={0.15} />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="#f1f5f9"
            strokeDasharray="3 3"
            className="dark:stroke-gray-700"
          />

          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8" }}
            className="dark:text-gray-300"
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            ticks={[0, 90, 180, 270, 360]}
            domain={[0, 360]}
            tick={{ fill: "#94a3b8" }}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "#e2e8f0", strokeWidth: 2 }}
          />

          <Area type="monotone" dataKey="g1" stroke="none" fill="url(#gray)" name="Series A" />
          <Area type="monotone" dataKey="g2" stroke="none" fill="url(#purple)" name="Series B" />
          <Area type="monotone" dataKey="g3" stroke="none" fill="url(#blue)" name="Series C" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AreaChartCard;
