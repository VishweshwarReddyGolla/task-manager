import { useDrag } from "react-dnd";

const ItemTypes = {
  TASK: "task",
};

function TaskItem({ task }) {
  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: ItemTypes.TASK,
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
  ref={dragRef}
  style={{
    padding: "12px",
    marginBottom: "10px",
    background: "#2d2d2d",
    color: "#fff",
    borderRadius: "6px",
    cursor: "grab",
    opacity: isDragging ? 0.5 : 1,
    border: "1px solid #444",
  }}
>
  {task.title}
</div>

  );
}

export default function TaskList({ tasks }) {
  return (
    <div style={{ maxHeight: "500px", overflowY: "auto" }}>
  {tasks.map(task => (
    <TaskItem key={task.id} task={task} />
  ))}
</div>

  );
}
