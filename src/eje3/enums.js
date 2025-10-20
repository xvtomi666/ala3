//PROTOTIPO ESTADO


function Estado(nombre, emoji) {
    this.nombre = nombre;
}

Estado.prototype.mostrar = function () {
    return `${this.nombre}`;
}

const ESTADO = {
    PENDIENTE: new Estado ("Pendiente"),
    COMPLETADA: new Estado ("Completada"),
    TERMINADA: new Estado ("Terminada"),
}

//PROTOTIPO DIFICULTAD
function Dificultad(estrellas) {
    this.estrellas = estrellas;
}

Dificultad.prototype.mostrar = function () {
    return `${"⭐".repeat(this.estrellas)}`;
}

const DIFICULTADES = {
    BAJA: new Dificultad(1),
    MEDIA: new Dificultad(2),
    DIFICIL: new Dificultad(1),
}

export {ESTADO,DIFICULTADES};