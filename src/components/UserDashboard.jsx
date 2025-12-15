import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getTasks, saveTasks } from "../utils/storage";

export default function UserDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks().filter(t => t.assigneeId === user.id));
  }, [user.id]);

  const completeTask = (id) => {
    const updated = getTasks().map(t =>
      t.id === id ? { ...t, status: "Completed" } : t
    );
    saveTasks(updated);
    setTasks(updated.filter(t => t.assigneeId === user.id));
  };

  return (
    <>
      <h1>My Tasks</h1>
      {tasks.map(t => (
        <div key={t.id}>
          {t.title} — {t.status}
          <button onClick={() => completeTask(t.id)}>Complete</button>
        </div>
      ))}
    </>
  );
}
