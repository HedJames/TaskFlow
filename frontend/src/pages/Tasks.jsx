import MainLayout from "../layouts/MainLayout";

import TaskInput from "../components/tasks/TaskInput";
import TaskList from "../components/tasks/TaskList";

import { useTasks } from "../context/TaskContext";

function Tasks() {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  return (
    <MainLayout>

      <h1 className="text-4xl text-white font-bold mb-6">
        Mis tareas
      </h1>

      <TaskInput addTask={addTask} />

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

    </MainLayout>
  );
}

export default Tasks;