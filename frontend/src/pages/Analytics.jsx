import MainLayout from "../layouts/MainLayout";

import { useTasks } from "../context/TaskContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  const { tasks } = useTasks();

  const completed = tasks.filter((t) => t.done).length;
  const pending = tasks.filter((t) => !t.done).length;

  const data = [
    { name: "Completadas", value: completed },
    { name: "Pendientes", value: pending },
  ];

  const COLORS = ["#22c55e", "#eab308"];

  return (
    <MainLayout>

      <h1 className="text-4xl text-white font-bold mb-6">
        Analytics
      </h1>

      <div className="bg-slate-800 p-6 rounded-3xl h-[400px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              outerRadius={120}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </MainLayout>
  );
}

export default Analytics;