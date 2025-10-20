// Crear un objeto, definir propiedades y metodos

let persona = {

    // Estos son propiedades y se definen de esta manera, propiedad: valor
    nombre: 'Jorge',
    apellido: 'Alvarez',
    email: 'nose@gmail.com',
    edad: 19,

    // Estos son metodos
    nombreCompleto: function(){
        return `${this.nombre} ${this.apellido}`;
    }
}

console.log(persona.nombre);
console.log(persona.apellido);
console.log(persona.nombreCompleto());

// Forma distinta de hacer funciones
// de esta manera definimos un objeto vacio, al cual le podemos agregar mas tarde los valores
let persona2 = new Object();
persona2.nombre = 'Jorge';
persona2.apellido = 'Keo';


// acceder a propiedades de un objeto

console.log(persona.nombre);
console.log(persona['apellido']);

// for in 

for(nombrePropiedad in persona){
    console.log(nombrePropiedad);
    console.log(persona[nombrePropiedad]);
}

for(nombreP in persona){
    console.log(`${nombreP} = ${persona[nombreP]}`);
}

// para agregar una propiedad
persona.telefono = '12324244';

console.log(persona);

// Y para borrar propiedades es

delete persona.tel;

console.log(persona);

// Formas de imprimir un Object en js
// concatenar cada valor

console.log(`${persona.nombre} ${persona.apellido}`);

// con for in

for(nombrePp in persona){
    console.log(persona[nombrePp]);
}

let personaDatos = Object.values[persona];
console.log(personaDatos);

let personaString = JSON.stringify[persona];
console.log(personaString);