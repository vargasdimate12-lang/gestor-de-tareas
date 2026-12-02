import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos
} from "./tareas.js";

console.log("===== GESTOR DE TAREAS =====\n");

let tareas = [];

console.log("1. Registrar tres tareas");
tareas = agregarTarea(tareas, "Estudiar JavaScript");
tareas = agregarTarea(tareas, "Hacer el README");
tareas = agregarTarea(tareas, "Configurar Node");
console.table(listarTareas(tareas));

console.log("2. Buscar tarea con id 2");
console.log(buscarTareaPorId(tareas, 2));
console.log(
  "Buscar tarea con id 99:",
  buscarTareaPorId(tareas, 99),
  "\n"
);

console.log("3. Actualizar estados");
tareas = actualizarEstadoTarea(tareas, 2, "en_progreso");
tareas = actualizarEstadoTarea(tareas, 3, "completada");
console.table(tareas);

console.log("4. Filtrar tareas pendientes");
console.table(filtrarPorEstado(tareas, "pendiente"));

console.log("5. Resumen");
console.log(obtenerResumen(tareas));
console.log("¿Hay pendientes?:", hayTareasPendientes(tareas));
console.log(
  "¿Todas completadas?:",
  estanTodasCompletadas(tareas),
  "\n"
);

console.log("6. Ordenar por título");
console.table(ordenarTareasPorTitulo(tareas));

console.log("7. Títulos");
console.log(obtenerTitulos(tareas), "\n");

console.log("8. Eliminar tarea con id 1");
tareas = eliminarTarea(tareas, 1);
console.table(tareas);

console.log("9. Validaciones");

try {
  agregarTarea(tareas, "   ");
} catch (error) {
  console.log("Error:", error.message);
}

try {
  actualizarEstadoTarea(tareas, 2, "cancelada");
} catch (error) {
  console.log("Error:", error.message);
}

try {
  actualizarEstadoTarea(tareas, 99, "completada");
} catch (error) {
  console.log("Error:", error.message);
}

console.log("\nResumen final:", obtenerResumen(tareas));