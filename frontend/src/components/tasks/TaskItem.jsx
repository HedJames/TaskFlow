function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li className="bg-slate-800 border border-slate-700 rounded-2xl p-4 mb-3 flex items-center justify-between hover:scale-[1.01] transition">

      <span
        onClick={() => toggleTask(task.id)}
        className={`cursor-pointer text-lg ${
          task.done
            ? "line-through text-slate-500"
            : "text-white"
        }`}
      >
        {task.text}
      </span>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-400 hover:text-red-600 transition"
      >
        ✕
      </button>

    </li>
  );
}

export default TaskItem;