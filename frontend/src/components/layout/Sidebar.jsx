import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-slate-950 border-r border-slate-800 p-5">

      <h1 className="text-2xl font-bold text-white mb-10">
        🚀 TaskFlow
      </h1>

      <nav className="flex flex-col gap-4">

        <Link
          to="/dashboard"
          className="text-slate-300 hover:text-white"
        >
          Dashboard
        </Link>

        <Link
          to="/tasks"
          className="text-slate-300 hover:text-white"
        >
          Tareas
        </Link>

        <Link
          to="/analytics"
          className="text-slate-300 hover:text-white"
        >
          Analytics
        </Link>

      </nav>
    </div>
  );
}

export default Sidebar;