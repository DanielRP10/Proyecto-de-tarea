import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { TasksPage } from "./pages/TasksPage";
import { TaskFormPage } from "./pages/TaskFormPage";
import { Navigation } from "./components/Navigation";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <div className="container my-5">
        {/* Header */}
        <header className="mb-4 text-center">
          <h1 className="display-4 text-primary">Gestión de Tareas</h1>
          <p className="lead text-muted">Organiza tus tareas de forma eficiente</p>
        </header>

        {/* Navegación */}
        <Navigation />

        {/* Contenedor principal con sombra y padding */}
        <div className="p-4 shadow-sm bg-light rounded">
          <Routes>
            <Route path="/" element={<Navigate to="/tasks" />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/tasks-create" element={<TaskFormPage />} />
            <Route path="/tasks/:id" element={<TaskFormPage />} />
            {/* Ruta 404 */}
            <Route path="*" element={
              <div className="text-center text-danger">
                <h2>Página no encontrada</h2>
                <p>La ruta que ingresaste no existe.</p>
              </div>
            } />
          </Routes>
        </div>

        {/* Toasts */}
        <Toaster position="top-right" />
      </div>
    </BrowserRouter>
  );
}

export default App;
