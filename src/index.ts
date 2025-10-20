import promptSync from "prompt-sync";
import { suma, resta, multi, div } from "./operaciones.ts";

const prompt = promptSync();

function main(): void {
    console.log("Seleccione una operación:");
    console.log("1. Suma");
    console.log("2. Resta");
    console.log("3. Multiplicación");
    console.log("4. División");

    const operacion = prompt("Ingrese el número de la operación (1-4): ");

    const num1 = parseFloat(prompt("Ingrese el primer número: "));
    const num2 = parseFloat(prompt("Ingrese el segundo número: "));

    let resultado: number;
    

    try {
        switch (operacion) {
            case "1":
                resultado = suma(num1, num2);
                console.log(`El resultado de la suma es: ${resultado}`);
                break;
            case "2":
                resultado = resta(num1, num2);
                console.log(`El resultado de la resta es: ${resultado}`);
                break;
            case "3":
                resultado = multi(num1, num2);
                console.log(`El resultado de la multiplicación es: ${resultado}`);
                break;
            case "4":
                resultado = div
                    (num1, num2);
                console.log(`El resultado de la división es: ${resultado}`);
                break;
            default:
                console.log("Operación no válida");
        }
    }
    catch (error) {
        console.error(`Error: ${(error as Error).message}`);
    }
    return main();
}

main();
