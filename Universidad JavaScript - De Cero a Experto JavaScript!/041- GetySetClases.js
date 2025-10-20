// Los nombres de clases van en mayusculas
class Persona{

    // constructor de la clase, si no se define JavaScript agrega uno vacio
    constructor(nombre, apellido){
        // se acostumbra a usar guin bajo para las propiedades
        this._nombre = nombre;
        this._apellido = apellido;
    }

    get nombre(){
        return this._nombre;
    }

    set nombre(nombre){
        this._nombre = nombre;
    }
}


let persona1 = new Persona('Jorge', 'Alvarez')
console.log(persona1.nombre);//manda a llamar el metodo get y obtiene el valor

persona1.nombre = 'Juan Carlos';//accedemos mediante el metodo set y cambiamos su atributo nombre
console.log(persona1.nombre);
