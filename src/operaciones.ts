function suma(a: number, b:number): number {
    return a + b;
}

function resta(a: number, b:number): number {
    return a - b;
}

function multi(a: number, b:number): number {
    return a * b;
}

function div(a: number, b:number): number {
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    }
    return a / b;
}

export { suma, resta, multi, div };