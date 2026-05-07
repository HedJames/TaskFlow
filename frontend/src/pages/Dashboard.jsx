import MainLayout from "../layouts/MainLayout";
import { useTasks } from "../context/TaskContext";

function Dashboard() {
  const { tasks } = useTasks();

  const completed = tasks.filter((t) => t.done).length;
  const pending = tasks.filter((t) => !t.done).length;

  return (
    <MainLayout>

      <h1 className="text-4xl text-white font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-4">

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-slate-400">
            Total tareas
          </h2>

          <p className="text-3xl text-white font-bold">
            {tasks.length}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-slate-400">
            Completadas
          </h2>

          <p className="text-3xl text-green-400 font-bold">
            {completed}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-slate-400">
            Pendientes
          </h2>

          <p className="text-3xl text-yellow-400 font-bold">
            {pending}
          </p>
        </div>

      </div>

    </MainLayout>
  );
}

export default Dashboard;