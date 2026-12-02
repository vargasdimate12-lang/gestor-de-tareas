const ESTADOS_VALIDOS = ["pendiente", "en_progreso", "completada"];

function validarEstado(estado) {
  if (!ESTADOS_VALIDOS.includes(estado)) {
    throw new Error(
      `Estado inválido: "${estado}". Use: ${ESTADOS_VALIDOS.join(", ")}`
    );
  }
}

export function agregarTarea(tareas, titulo) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new Error("El título es obligatorio y no puede estar vacío");
  }

  const nuevoId =
    tareas.length === 0
      ? 1
      : Math.max(...tareas.map(t => t.id)) + 1;

  const nuevaTarea = {
    id: nuevoId,
    titulo: titulo.trim(),
    estado: "pendiente"
  };

  return [...tareas, nuevaTarea];
}

export function listarTareas(tareas) {
  return [...tareas];
}

export function buscarTareaPorId(tareas, id) {
  return tareas.find(t => t.id === id) || null;
}

export function actualizarEstadoTarea(tareas, id, estado) {
  validarEstado(estado);

  if (!buscarTareaPorId(tareas, id)) {
    throw new Error(`No existe una tarea con id ${id}`);
  }

  return tareas.map(t =>
    t.id === id
      ? { ...t, estado }
      : t
  );
}

export function eliminarTarea(tareas, id) {
  return tareas.filter(t => t.id !== id);
}

export function filtrarPorEstado(tareas, estado) {
  validarEstado(estado);
  return tareas.filter(t => t.estado === estado);
}

export function obtenerResumen(tareas) {
  return tareas.reduce(
    (resumen, tarea) => {
      resumen[tarea.estado]++;
      return resumen;
    },
    {
      pendiente: 0,
      en_progreso: 0,
      completada: 0
    }
  );
}

export function hayTareasPendientes(tareas) {
  return tareas.some(t => t.estado === "pendiente");
}

export function estanTodasCompletadas(tareas) {
  return (
    tareas.length > 0 &&
    tareas.every(t => t.estado === "completada")
  );
}

export function ordenarTareasPorTitulo(tareas) {
  return [...tareas].sort((a, b) =>
    a.titulo.localeCompare(b.titulo, "es")
  );
}

export function obtenerTitulos(tareas) {
  return tareas.map(t => t.titulo);
}