import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

const data = [
  { name: 'Jan', sales: 400 },
  { name: 'Feb', sales: 300 },
  { name: 'Mar', sales: 500 },
  { name: 'Apr', sales: 200 },
];

export default function DataChart() {
  return (
    <div className='p-7'>
      <div className="bg-gray-300 rounded-lg p-4 flex justify-center">
        <LineChart width={300} height={250} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#f59e0b"
          />
        </LineChart>
      </div>
    </div>
  );
}