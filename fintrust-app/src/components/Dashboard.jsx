import { PieChart, Pie, Tooltip, Cell } from "recharts";

const data = [
  { name: "Safe", value: 12 },
  { name: "Fraud Flags", value: 3 },
];

const COLORS = ["#4ade80", "#f87171"];

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <PieChart width={300} height={300}>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={120} fill="#8884d8" label>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
