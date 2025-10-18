"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TimelineChartProps {
  data: Array<{
    month: string;
    amount: number;
    cumulative: number;
  }>;
}

export function TimelineChart({ data }: TimelineChartProps) {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip
            formatter={(value, name) => [
              `$${value.toLocaleString()}`,
              name === "amount" ? "Monthly Contribution" : "Cumulative Savings",
            ]}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#2D9A86"
            strokeWidth={2}
            dot={{ fill: "#2D9A86", strokeWidth: 2, r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="cumulative"
            stroke="#EEFE6D"
            strokeWidth={2}
            dot={{ fill: "#EEFE6D", strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
