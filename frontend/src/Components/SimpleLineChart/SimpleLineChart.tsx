import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Props<T extends Record<string, any>> = {
  data: T[];
  xAxis: keyof T;
  dataKey: keyof T;
};

function SimpleLineChart<T extends Record<string, any>>({
  data,
  xAxis,
  dataKey,
}: Props<T>) {
  return (
    <ResponsiveContainer width="99%" height={500}>
      <LineChart
        data={data}
        margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip />
        <Line type="monotone" dataKey={dataKey as string} activeDot={{ r: 8 }} />
        <XAxis dataKey={xAxis as string} />
        <YAxis />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default SimpleLineChart;
