import { useState } from "react";

function TaskInput({ addTask }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    addTask(text);
    setText("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAdd();
          }
        }}
        type="text"
        placeholder="Escribe una tarea..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 bg-slate-800 text-white border border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleAdd}
        className="bg-blue-600 hover:bg-blue-700 transition px-5 rounded-xl text-white font-semibold"
      >
        +
      </button>
    </div>
  );
}

export default TaskInput;
