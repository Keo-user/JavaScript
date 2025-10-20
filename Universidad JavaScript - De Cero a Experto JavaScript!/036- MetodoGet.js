let persona = {

    // Estos son propiedades y se definen de esta manera, propiedad: valor
    nombre: 'Jorge',
    apellido: 'Alvarez',
    email: 'nose@gmail.com',
    edad: 19,

    // Estos son metodos
    get nombreCompleto(){
        return `${this.nombre} ${this.apellido}`;
    }
}

console.log(persona.nombreCompleto);