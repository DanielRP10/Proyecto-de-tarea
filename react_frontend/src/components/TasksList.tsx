import { useEffect, useState } from "react";
import { getAllTasks } from "../api/tasks.api.ts";
import type { Task } from "../Interfaces/Task.ts";
import { TasksCard } from "./TasksCard.tsx";

export function TasksList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function loadTasks() {
      const res = await getAllTasks();
      setTasks(res.data);
    }
    loadTasks();
  }, []);

  return (
    <div className="container mt-4">
      {/* Título */}
      <h2 className="mb-4 text-center text-primary">Lista de Tareas</h2>

      {/* Grid de tasks */}
      <div className="row g-4">
        {tasks.length === 0 ? (
          <p className="text-center text-muted">No hay tareas disponibles</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="col-sm-6 col-md-4 col-lg-3">
              <TasksCard task={task} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
