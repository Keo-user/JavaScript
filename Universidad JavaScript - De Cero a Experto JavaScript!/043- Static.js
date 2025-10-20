class Persona{
    constructor(nombre, apellido){
        this._nombre = nombre;
        this._apellido = apellido;
    }

    get nombre(){
        return this._nombre
    }
    get apellido(){
        return this._apellido
    }

    set nombre(nombre){
        this._nombre = nombre;
    }
    set apellido(apellido){
        this._apellido = apellido;
    }

    nombreCompleto(){
        return `${this._nombre} ${this._apellido}`
    }

}

// usamos extends y la clase a heredar
class Empleado extends Persona{
    constructor(nombre, apellido, departamento){
        super(nombre, apellido)//llama al constructor de la clase padre
        this._departamento = departamento;
    }

    get departamento(){
        return this._departamento
    }

    set departamento(departamento){
        this._departamento = departamento;
    }

    // sobreescritura: modificar el comportamiento de un metodo de la clase padre
    //debe ser el mismo nombre que en la clase padre
    nombreCompleto(){
        return `${super.nombreCompleto()} del departamento de ${this._departamento}`
    }

    static saludar(){
        return 'saludos desde static'
    }
}


let persona1 = new Persona('Jorge', 'Alvarez');
console.log(persona1);

let empleado1 = new Empleado('Jorge', 'Alvarez', 'Sistemas');
console.log(empleado1);
empleado1.nombre = 'Jose';
console.log(empleado1);//usamos el metodo get del padre, dentro de la clase hija, sin problemas
console.log(empleado1.nombreCompleto());


//persona1.saludar(); no puede llamarse desde un objeto

console.log(Empleado.saludar());// se puede usar desde la clase