// Cadenas y funciones en JS
// Cadenas inmutables en js (no se puede modificar su valor)

function cambiarValor(parametro){
    parametro = 'Adios';
}

// lllamamos a la funcion

let argumento = 'Hola';
console.log(`Antes funcion: ${argumento}`);
cambiarValor(argumento);
console.log(`Ahora: ${argumento}`)

// Esto solo funciona con valores de tipo Objeto  y no de tipo primitivo