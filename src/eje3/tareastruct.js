//importando estado y dificultades

function Tarea(titulo, descripcion, estado, dificultad, vencimiento){
    this.titulo = titulo; 
    this.descripcion = descripcion;
    this.estado = estado; 
    this.dificultad = dificultad; 
    this.vencimiento = vencimiento;
    this.creacion = new Date();
}

Tarea.prototype.mostrarDetalles = function() {
    const estadoStr = (this.estado && typeof this.estado.mostrar === 'function') 
        ? this.estado.mostrar() 
        : (this.estado || "Sin estado");
    const dificultadStr = (this.dificultad && typeof this.dificultad.mostrar === 'function') 
        ? this.dificultad.mostrar() 
        : (this.dificultad || "Sin dificultad");
    const vencimientoStr = (this.vencimiento instanceof Date) 
        ? this.vencimiento.toLocaleString() 
        : (this.vencimiento || "Sin fecha");

    console.log("╔════════════════════════════════╗");
    console.log(`║ Título:       ${this.titulo}`);
    console.log(`║ Descripción:  ${this.descripcion || "Sin descripción"}`);
    console.log(`║ Estado:       ${estadoStr}`);
    console.log(`║ Dificultad:   ${dificultadStr}`);
    console.log(`║ Creación:     ${this.creacion.toLocaleString()}`);
    console.log(`║ Vencimiento:  ${vencimientoStr}`);
    console.log("╚════════════════════════════════╝");
};



export { Tarea };