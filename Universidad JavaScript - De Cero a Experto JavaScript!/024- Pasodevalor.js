// Paso valor JS
// Pasando informacion de tipo primitivo (number, bool, string)

function cambiarValor(parametro){
    parametro = 20;
}

let argumento = 10;
cambiarValor(argumento);
console.log(argumento);

// el valor no se cambia debido a la naturaleza diferente dr valor, local y global, y a esto se le conoce como paso por valor