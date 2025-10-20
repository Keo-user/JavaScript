class Empleado {
    constructor(nombre, sueldo){
        this._nombre = nombre;
        this._sueldo = sueldo;
    }

    get nombre(){
        return this._nombre;
    }

    set nombre(nombre){
        this._nombre = nombre;
    }

    get sueldo(){
        return this._sueldo;
    }

    set sueldo(sueldo){
        this._sueldo = sueldo;
    }

    obtenerDetalles(){
        return `Empleado\n{nombre:${this._nombre}, sueldo: ${this._sueldo}}`;
    }

}


class Gerente extends Empleado{
    constructor(nombre, sueldo, departamento){
        super(nombre, sueldo);
        this._departamento = departamento;
    }

    get departamento(){
        return this._departamento;
    }

    set departamento(departamento){
        this._departamento = departamento;
    }

    obtenerDetalles(){
        return `Gerente\n ${super.obtenerDetalles()} depto : ${this._departamento}`
    }
}

function imprimir(tipo){
    console.log(tipo.obtenerDetalles());
}


let gerente1 = new Gerente('Carlos', '20.000', 'Sistemas');

console.log(gerente1.obtenerDetalles());

imprimir(gerente1);