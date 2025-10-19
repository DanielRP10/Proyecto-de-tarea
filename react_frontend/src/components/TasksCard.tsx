import type { Task } from "../Interfaces/Task.ts";
import { useNavigate } from "react-router-dom";

interface Props {
  task: Task;
}

export function TasksCard({ task }: Props) {
  const navigate = useNavigate();

  return (
    <div
      className="card h-100 shadow-sm"
      style={{ cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" }}
      onClick={() => navigate("/tasks/" + task.id)}
      onMouseEnter={(e) => {
        const target = e.currentTarget;
        target.style.transform = "scale(1.03)";
        target.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        const target = e.currentTarget;
        target.style.transform = "scale(1)";
        target.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
      }}
    >
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{task.title}</h5>
        <p className="card-text text-muted flex-grow-1">{task.descripcion}</p>

        <div className="form-check mt-2">
          <input
            className="form-check-input"
            type="checkbox"
            checked={task.done}
            readOnly
            id={`task-${task.id}`}
          />
          <label className="form-check-label" htmlFor={`task-${task.id}`}>
            {task.done ? "Completada" : "Pendiente"}
          </label>
        </div>
      </div>
    </div>
  );
}
