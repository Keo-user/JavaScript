// Se recomienda que los metodos constructores de un objeto se definan en mayusculas
// Funcion constructor de objetos tipo Persona, para crear objetos de este tipo
function Persona(nombre, apellido, email ){
    
    // la propiedad nombre dentro del mismo objeto es igual al parametro que se asignara posteriormente, al igual que los demas
    this.nombre = nombre;
    this.apellido = apellido;
    this.email = email;
    this.nombreCompleto = function(){
        return `${this.nombre} ${this.apellido}`
    }
}

let padre = new Persona('Jorge', 'Alvarez', 'asda@gmail.com');

console.log(padre);
console.log(padre.nombreCompleto());


let hijo = new Persona('Juan', 'Joshua', 'masda@gmail.com')

console.log(hijo);


let miCadena1 = new String('Hola');