import { useEffect, useState } from "react";
import { initStorage, getTasks } from "../utils/storage";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import UserList from "./UserList";

import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function AdminDashboard() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = () => setTasks(getTasks());

  useEffect(() => {
    initStorage();
    loadTasks();
  }, []);

  return (
    <DndProvider backend={HTML5Backend}>
      <h1>Admin Dashboard</h1>

      <TaskForm refresh={loadTasks} />

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "40px",
    marginTop: "30px",
  }}
>
  <TaskList tasks={tasks} />
  <UserList refresh={loadTasks} />
</div>

    </DndProvider>
  );
}

