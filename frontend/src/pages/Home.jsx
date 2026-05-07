import { useState, useEffect } from "react";
import TaskInput from "../components/tasks/TaskInput";
import TaskList from "../components/tasks/TaskList";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));

    if (saved) {
      setTasks(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (!text.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        done: false,
      },
    ]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.done;
    if (filter === "pending") return !task.done;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.done).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-950 border border-slate-700 rounded-3xl shadow-2xl p-6">
        <h1 className="text-4xl font-bold text-white text-center mb-2">
          📝 TaskFlow
        </h1>

        <p className="text-slate-400 text-center mb-6">
          Organiza tus tareas fácilmente
        </p>

        <TaskInput addTask={addTask} />
        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-lg ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
          >
            Todas
          </button>

          <button
            onClick={() => setFilter("pending")}
            className={`px-3 py-1 rounded-lg ${
              filter === "pending"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
          >
            Pendientes
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded-lg ${
              filter === "completed"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
          >
            Completadas
            <p className="text-center text-slate-400 mb-4">
              Tienes {pendingCount} tareas pendientes
            </p>
          </button>
        </div>

        <TaskList
          tasks={filteredTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}

export default Home;
