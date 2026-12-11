let tareas = [];

const formTarea = document.getElementById("form-tarea");
const inputTarea = document.getElementById("input-tarea");

function crearTarea(texto) {
  const nuevaTarea = {
    id: Date.now(),
    texto: texto.trim(),
    completada: false
  };
  tareas.push(nuevaTarea);
  if (typeof renderizarTareas === "function") {
    renderizarTareas();
  }
}

formTarea.addEventListener("submit", (e) => {
  e.preventDefault();
  if (inputTarea.value.trim() !== "") {
    crearTarea(inputTarea.value);
    inputTarea.value = "";
  }
});
const listaTareas = document.getElementById("lista-tareas");

function renderizarTareas() {
  listaTareas.innerHTML = "";

  if (tareas.length === 0) {
    listaTareas.innerHTML = `<li class="tarea-vacia">No hay tareas pendientes</li>`;
    return;
  }

  tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.className = "tarea-item";
    li.innerHTML = `<span>${tarea.texto}</span>`;
    listaTareas.appendChild(li);
  });
}

renderizarTareas();