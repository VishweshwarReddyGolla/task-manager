import { useState } from "react";
import { v4 as uuid } from "uuid";
import { getUsers, getTasks, saveTasks } from "../utils/storage";

export default function TaskForm({ refresh }) {
  const users = getUsers();
  const [title, setTitle] = useState("");
  const [assigneeId, setAssigneeId] = useState(users[0].id);

  const addTask = () => {
    const tasks = getTasks();
    tasks.push({
      id: uuid(),
      title,
      assigneeId: Number(assigneeId),
      status: "Pending"
    });
    saveTasks(tasks);
    refresh();
  };

  return (
    <>
      <input placeholder="Task title" onChange={e => setTitle(e.target.value)} />
      <select onChange={e => setAssigneeId(e.target.value)}>
        {users.map(u => (
          <option key={u.id} value={u.id}>{u.username}</option>
        ))}
      </select>
      <button onClick={addTask}>Add Task</button>
    </>
  );
}
