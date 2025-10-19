import { useForm } from "react-hook-form";
import { createTasks, deleteTask, updateTask, getTask } from "../api/tasks.api.ts"; 
import type { Task } from "../Interfaces/Task";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

type CreateTaskDTO = Omit<Task, "id">;

export function TaskFormPage() {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<CreateTaskDTO>();
  const navigate = useNavigate();
  const params = useParams();
  const [loading, setLoading] = useState(false);

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);
    try {
      if (params.id) {
        await updateTask(Number(params.id), data);
        toast.success("Tarea actualizada");
      } else {
        await createTasks(data);
        toast.success("Tarea creada");
      }
      navigate("/tasks");
    } catch (error) {
      toast.error("Ocurrió un error, intenta de nuevo");
    } finally {
      setLoading(false);
    }
  });

  useEffect(() => {
    async function loadTask() {
      if (params.id) {
        const res = await getTask(Number(params.id));
        setValue("title", res.data.title);
        setValue("descripcion", res.data.descripcion);
        setValue("done", res.data.done);
      }
    }
    loadTask();
  }, [params.id, setValue]);

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h3 className="text-center text-primary mb-4">
          {params.id ? "Editar Tarea" : "Crear Tarea"}
        </h3>

        <form onSubmit={onSubmit} className="d-flex flex-column gap-3">
          <div className="form-group">
            <input
              type="text"
              placeholder="Título de la tarea"
              className="form-control"
              {...register("title", { required: true })}
            />
            {errors.title && <small className="text-danger">Campo requerido</small>}
          </div>

          <div className="form-group">
            <textarea
              rows={4}
              placeholder="Descripción"
              className="form-control"
              {...register("descripcion", { required: true })}
            />
            {errors.descripcion && <small className="text-danger">Campo requerido</small>}
          </div>

          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              {...register("done")}
              id="doneCheckbox"
            />
            <label className="form-check-label" htmlFor="doneCheckbox">
              Completada
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary mt-3"
            disabled={loading}
            style={{ transition: "transform 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {params.id ? "Actualizar Tarea" : "Crear Tarea"}
          </button>
        </form>

        {params.id && (
          <button
            className="btn btn-danger mt-3 w-100"
            onClick={async () => {
              const confirm = window.confirm("¿Estás seguro de eliminar esta tarea?");
              if (confirm) {
                await deleteTask(Number(params.id));
                toast.error("Tarea eliminada");
                navigate("/tasks");
              }
            }}
            style={{ transition: "transform 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Eliminar Tarea
          </button>
        )}
      </div>
    </div>
  );
}
