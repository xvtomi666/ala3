import { Tarea } from "./tareastruct.js";
import { ESTADO, DIFICULTADES } from "./enums.js";
import promptSync from "prompt-sync";

const tareas = [];
const maxtareas = 10;
const prompt = promptSync();

//1 Ver todas las tareas 
Tarea.prototype.verTareas = function (tareas) {
    if (!Array.isArray(tareas) || tareas.length === 0) {
        console.log("No hay tareas disponibles.");
        return;
    }
    tareas.forEach((tarea, index) => {
        console.log(`\nTarea ${index + 1}:`);
        if (tarea && typeof tarea.mostrarDetalles === "function") {
            tarea.mostrarDetalles();
        } else {
            console.log(tarea);
        }
    });
} 

//1 Ver tareas por estado
Tarea.prototype.verTareasPorEstado = function (tareas, estadoBuscado) {
    const tareasFiltradas = tareas.filter(tarea => tarea.estado.nombre === estadoBuscado);
    if (tareasFiltradas.length === 0) {
        console.log(`No hay tareas con el estado: ${estadoBuscado}`);
        return;
    }
    tareasFiltradas.forEach((tarea, index) => {
        console.log(`\nTarea ${index + 1}:`);
        tarea.mostrarDetalles();
    });
}

//2 Buscar Tarea 
Tarea.prototype.buscarTarea = function (tareas, tituloBuscado) {
    const tareaEncontrada = tareas.find(tarea => tarea.titulo.toLowerCase() === tituloBuscado.toLowerCase());
    if (tareaEncontrada) {
        console.log("Tarea encontrada:");
        tareaEncontrada.mostrarDetalles();
    } else {
        console.log(`No se encontró ninguna tarea con el título: ${tituloBuscado}`);
    }
} 

//4 Agregar tareas
Tarea.prototype.agregarTarea = function () {
    if (tareas.length >= maxtareas) {
        console.log("No se pueden agregar más tareas. Límite alcanzado.");
        return;
    }
    const titulo = prompt("Ingrese el titulo de la tarea: "); 
    const descripcion = prompt("Ingrese la descripción de la tarea (opcional): "); 
    console.log("Seleccione la dificultad de la tarea:");
    console.log("1. Baja");
    console.log("2. Media");
    console.log("3. Difícil");
    const dificultadInput = prompt("Ingrese el número correspondiente a la dificultad: ");
    let dificultad;
    switch (dificultadInput) {
        case "1":
            dificultad = DIFICULTADES.BAJA;
            break;
        case "2":
            dificultad = DIFICULTADES.MEDIA;
            break;
        case "3":
            dificultad = DIFICULTADES.DIFICIL;
            break;
        default:
            console.log("Dificultad inválida. Se asignará 'Baja' por defecto.");
            dificultad = DIFICULTADES.BAJA;
    }
    const vencimientoInput = prompt("Ingrese la fecha de vencimiento (YYYY-MM-DD) o deje en blanco: ");
    const vencimiento = vencimientoInput ? new Date(vencimientoInput) : null;

    const nuevaTarea = new Tarea(titulo, descripcion, ESTADO.PENDIENTE, dificultad, vencimiento);
    tareas.push(nuevaTarea);
    console.log("Tarea agregada exitosamente.");
};


    
    





export { tareas };