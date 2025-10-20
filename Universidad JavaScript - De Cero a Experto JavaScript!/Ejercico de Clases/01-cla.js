class Persona{

    static contadorPersonas = 0;

    constructor(nombre, apellido, edad){
        this._nombre = nombre;
        this._apellido = apellido;
        this._edad = edad;
        Persona.contadorPersonas++;
        this._idPersona = Persona.contadorPersonas;
    }

    get nombre(){
        return this._nombre;
    }

    set nombre(nombre){
        this._nombre = nombre;
    }

    get apellido(){
        return this._apellido;
    }

    set apellido(apellido){
        this._apellido = apellido;
    }

    get edad(){
        return this._edad;
    }

    set edad(edad){
        this._edad = edad;
    }

    get idPersona(){
        return this._idPersona;
    }
}


class Empleado extends Persona{

    static contadorEmpleados = 0;

    constructor(nombre, apellido, edad, sueldo){
        super(nombre, apellido, edad);
        this._sueldo = sueldo
        Empleado.contadorEmpleados++;
        this._idEmpleado = Empleado.contadorEmpleados;
    }

    get idEmpleado(){
        return this._idEmpleado;
    }

    get sueldo(){
        return this._sueldo;
    }

    set sueldo(sueldo){
        this._sueldo = sueldo;
    }
}

class Cliente extends Persona{

    static contadorClientes = 0;

    constructor(nombre, apellido, edad, fechaRegistro){
        super(nombre, apellido, edad)
        this._fechaRegistro = fechaRegistro;
        Cliente.contadorClientes++;
        this._idCliente = Cliente.contadorClientes;
    }

    get idCliente(){
        return this._idCliente;
    }

    get fechaRegistro(){
        return this.fechaRegistro;
    }

    set fechaRegistro(fechaRegistro){
        this._fechaRegistro = fechaRegistro;
    }
}


let empleado1 = new Empleado('Jorge', 'Alvarez', '19', '2.000.000');

let cliente1 = new Cliente('Solaire', 'Pacheco', '34', '14/05/2024');

let empleado2 = new Empleado('Keo', 'Jhonson', '45', '3.000.000');
