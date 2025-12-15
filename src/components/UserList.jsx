import { useDrop } from "react-dnd";
import { getUsers, getTasks, saveTasks } from "../utils/storage";

const ItemTypes = {
  TASK: "task",
};

function UserCard({ user, refresh }) {
  const [{ isOver }, dropRef] = useDrop(() => ({
  accept: ItemTypes.TASK,
  drop: (draggedTask) => {
    const tasks = getTasks().map((task) =>
      task.id === draggedTask.id
        ? { ...task, assigneeId: user.id }
        : task
    );
    saveTasks(tasks);
    refresh();
  },
  collect: (monitor) => ({
    isOver: monitor.isOver(),
  }),
}));


  <div
  ref={dropRef}
  style={{
    padding: "14px",
    border: "2px dashed #888",
    marginBottom: "12px",
    borderRadius: "6px",
    background: isOver ? "#3a3a3a" : "transparent",
    color: "#fff",
    textAlign: "center",
  }}
>
  {user.username}
</div>

}

export default function UserList({ refresh }) {
  const users = getUsers();

  return (
    <div>
      <h3>Users</h3>
      {users.map((user) => (
        <UserCard key={user.id} user={user} refresh={refresh} />
      ))}
    </div>
  );
}
