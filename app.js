let tareas = [];

const formTarea = document.getElementById("form-tarea");
const inputTarea = document.getElementById("input-tarea");
const listaTareas = document.getElementById("lista-tareas");

function crearTarea(texto) {
  const nuevaTarea = {
    id: Date.now(),
    texto: texto.trim(),
    completada: false
  };
  tareas.push(nuevaTarea);
  renderizarTareas();
}

function alternarTarea(id) {
  tareas = tareas.map((t) =>
    t.id === id ? { ...t, completada: !t.completada } : t
  );
  renderizarTareas();
}

function eliminarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);
  renderizarTareas();
}

function renderizarTareas() {
  listaTareas.innerHTML = "";

  if (tareas.length === 0) {
    listaTareas.innerHTML = `<li class="tarea-vacia">No hay tareas pendientes</li>`;
    return;
  }

  tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.className = "tarea-item";
    li.innerHTML = `
      <span class="${tarea.completada ? "tarea-completada" : ""}">${tarea.texto}</span>
      <div class="acciones-tarea">
        <button class="btn-completar" onclick="alternarTarea(${tarea.id})">
          ${tarea.completada ? "Desmarcar" : "Completar"}
        </button>
        <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
      </div>
    `;
    listaTareas.appendChild(li);
  });
}

formTarea.addEventListener("submit", (e) => {
  e.preventDefault();
  if (inputTarea.value.trim() !== "") {
    crearTarea(inputTarea.value);
    inputTarea.value = "";
  }
});

renderizarTareas();