import promptsync from "prompt-sync"
import { Tarea } from "./tareastruct.js";
import { tareas} from "./funciones.js";

const prompt = promptsync();

//main 
function main() {
    let opcion;
    do {
        console.log("\n--- Menú de Tareas ---");
        console.log("1. Ver todas las tareas");
        console.log("2. Ver tareas por estado");
        console.log("3. Buscar tarea por título");
        console.log("4. Agregar tarea");
        console.log("5. Salir");
        opcion = prompt("Seleccione una opción: ");
        
        switch (opcion) {
            case "1":
                Tarea.prototype.verTareas(tareas);
                break;
            case "2":
                const estadoBuscado = prompt("Ingrese el estado de las tareas a ver (Pendiente, Completada, Terminada): ");
                Tarea.prototype.verTareasPorEstado(tareas, estadoBuscado);
                break;
            case "3":
                const tituloBuscado = prompt("Ingrese el título de la tarea a buscar: ");
                Tarea.prototype.buscarTarea(tareas, tituloBuscado);
                break;
            case "4":
                Tarea.prototype.agregarTarea();
                break;
            case "5":
                console.log("Saliendo del programa...");
                break;
            default:
                console.log("Opción no válida. Intente nuevamente.");
        }
    } while (opcion !== "5");
}

main();


