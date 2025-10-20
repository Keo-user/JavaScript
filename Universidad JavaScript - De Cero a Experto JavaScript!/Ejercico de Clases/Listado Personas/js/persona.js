export;

class Persona{

    constructor(nombre, apellido){

        this.nombre = nombre;
        this.apellido = apellido;


    }

    get nombre(){
        return this.nombre;
    }
    set nombre(nombre){
        this.nombre = nombre;
    }
    get apellidp(){
        return this.apellido;
    }
    set apellido(apellido){
        this.apellido = apellido;
    }

}