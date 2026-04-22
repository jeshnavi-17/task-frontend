import { useEffect, useState } from "react";
import { getTasks } from "./api";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Task Manager</h2>
      <TaskInput refresh={loadTasks} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;