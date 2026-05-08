import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  // GET TASKS
  const fetchTasks = async () => {
    const res = await fetch(
      "http://localhost:3000/tasks",
      {
        headers:{
          Authorization:
            "Bearer " + localStorage.getItem("token"),
        }
      }
    );

    const data = await res.json();

    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const addTask = async (text) => {
    if (!text.trim()) return;

    await fetch("http://localhost:3000/tasks", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization:
          "Bearer " + localStorage.getItem("token"),
      },

      body: JSON.stringify({
        text,
      }),
    });

    fetchTasks();
  };

  // TOGGLE TASK
  const toggleTask = async (id) => {
    await fetch(
      `http://localhost:3000/tasks/${id}`,
      {
        method: "PUT",
      }
    );

    fetchTasks();
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    await fetch(
      `http://localhost:3000/tasks/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchTasks();
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}