
//Define el estado: un array de objetos { id, texto, completada }.
let tareas = []
//funciones del núcleo: agregar, eliminar y alternar una tarea.
const generarId = () => {
  return Date.now();
};
//se agrega la persistencia la llamr la funcion guardarTareas 
const agregarTarea = (texto) => {
    if (texto.length === 0) {
        throw new Error("La tarea no puede estar vacía");
    }
    const nuevaTarea = {id: generarId(), texto: texto,completada:false}
    tareas = [...tareas, nuevaTarea];
    guardarTareas();
}
const eliminarTarea = (id) =>{
    tareas= tareas.filter(tarea => tarea.id !== id);
    guardarTareas();
}
const completarTarea = (id) => {
    tareas = tareas.map(tarea => tarea.id === id ? {...tarea,completada: !tarea.completada }:tarea);
    guardarTareas(); 
}
//obtener elementos
const listaTareas = document.querySelector("#listaTareas");
const contador = document.querySelector("#contador");
const formulario = document.querySelector("#form-tarea");
const inputTarea = document.querySelector("#inputTarea");
const mensajeError = document.querySelector("#mensajeError");

//renderizar tarea

const renderizarTareas = () => {
    listaTareas.innerHTML = "";

    tareas.forEach(tarea => {
        const li = document.createElement("li");
        li.dataset.id = tarea.id;
        //aqui consulte como hacer el tema de la checkbox y la linea ya que no sabia bien como realizarlo
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarea.completada;

        const texto = document.createElement("span");
        texto.textContent = tarea.texto;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        li.appendChild(checkbox);
        li.appendChild(texto);
        li.appendChild(botonEliminar);

        if (tarea.completada) {
            li.classList.add("completada");
        }

        listaTareas.appendChild(li);
    });
    //contador y determinar cantidad de tareas
    const completadas = tareas.filter(tarea => tarea.completada).length;
    contador.textContent = `${completadas} de ${tareas.length} completadas`;
};
// Listeners para completar y eliminar y submit
formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const texto = inputTarea.value;
    //manejo de errrores con trycatch
    try {
        agregarTarea(texto);
        renderizarTareas();
    } catch (error) {
        mensajeError.textContent = error.message;
        setTimeout(() => {
            mensajeError.textContent = "";
        }, 2000);
    }
});
//listener eliminar y completar tareas
listaTareas.addEventListener("click", (event) => {

    if (event.target.tagName === "BUTTON") {

        const li = event.target.parentElement;
        const id = Number(li.dataset.id);

        eliminarTarea(id);
        renderizarTareas();
    }

    if (event.target.type === "checkbox") {

        const li = event.target.parentElement;
        const id = Number(li.dataset.id);

        completarTarea(id);
        renderizarTareas();
    }
});


//guardar tareas corresponde a la persistencia asi mismo como cargar tareas que hace un get a las tareas guardadas
const guardarTareas = () => {
  try {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  } catch (error) {
    console.error("No se pudo guardar:", error);
  }
};

const cargarTareas = () => {
  try {
    const datosGuardados = localStorage.getItem("tareas");
    if (datosGuardados) {
      tareas = JSON.parse(datosGuardados);
    }
  } catch (error) {
    console.error("No se pudo cargar:", error);
    tareas = [];
  }
};

cargarTareas();
renderizarTareas();