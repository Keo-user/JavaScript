import { Persona } from "./persona";

let personas = [];

function agregar(){
    let forma = document.getElementById('forma')

    let nombre = forma['nombre']
    let apellido = forma['apellido']

    let persona = new Persona(nombre, apellido)

    personas.push(persona)
}

console.log(personas)

function mostrarPersonas(){
    
}