import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Monday", studyHours: 4, mood: 7 },
  { name: "Tuesday", studyHours: 5, mood: 6 },
  { name: "Wednesday", studyHours: 3, mood: 8 },
  { name: "Thursday", studyHours: 6, mood: 5 },
  { name: "Friday", studyHours: 7, mood: 7 },
  { name: "Saturday", studyHours: 4, mood: 9 },
  { name: "Sunday", studyHours: 2, mood: 4 },
];

const Graph = ({ sidebarCollapsed }) => {
  return (
    <div
      className={`mx-auto relative h-auto ${
        sidebarCollapsed
          ? "max-w-[calc(1440px - 256)]"
          : "max-w-[calc(1440px - 64px)]"
      } text-white bg-gray-800 py-8 pr-8 rounded-lg shadow-lg`}
    >
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            width={500}
            height={300}
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="studyHours"
              stroke="#8884d8"
              activeDot={{ r: 8 }}
            />
            <Line type="monotone" dataKey="mood" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Graph;
