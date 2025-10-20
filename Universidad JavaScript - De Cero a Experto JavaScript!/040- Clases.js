
// Los nombres de clases van en mayusculas
class Persona{

    // constructor de la clase, si no se define JavaScript agrega uno vacio
    constructor(nombre, apellido){
        // creamos la propiedad nombre y su valor es el parametro que recibe el constructor
        this.nombre = nombre;
        this.apellido = apellido;
    }
}

// A esto se le conoce como instancia de clase o objeto
let persona1 = new Persona('Jorge', 'Alvarez');

console.log(persona1);

let persona2 = new Persona('Carlos', 'Lara')