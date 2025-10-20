let persona1 = {
    nombre: 'Juan',
    apellido: 'Perez',
    nombreCompleto: function(titulo, tel){
        return `${titulo} ${this.nombre} ${this.apellido} ${tel}`
    }
}
let persona2 = {
    nombre: 'Carlos',
    apellido: 'Lara',
}

console.log(persona1.nombreCompleto.call(persona2, 'Ing', '544'));

let arreglo = ['Ing', '23243434']
console.log(persona1.nombreCompleto.apply(persona2, arreglo))