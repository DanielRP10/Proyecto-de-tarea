import { NavLink } from "react-router-dom";

export function Navigation() {
  return (
    <div className="text-center my-4">
      {/* Título principal */}
      <h1 className="text-primary mb-3">Task App</h1>

      {/* Botones de navegación */}
      <div className="d-flex justify-content-center gap-3">
        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            `btn btn-outline-primary ${isActive ? "active" : ""}`
          }
        >
          Tasks
        </NavLink>
        <NavLink
          to="/tasks-create"
          className={({ isActive }) =>
            `btn btn-outline-success ${isActive ? "active" : ""}`
          }
        >
          Create Task
        </NavLink>
      </div>
    </div>
  );
}
