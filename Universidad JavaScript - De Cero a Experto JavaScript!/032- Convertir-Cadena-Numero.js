// convertir cadena a nuemro js

let a = '10', b = '20';

// ya que son cadenas si tratamos de sumarlas se van a concatenar en vez de sumarse

// convertir a numeros

let suma = parseInt(a) + parseInt(b);

console.log(suma);

// Convertir de numero a cadena

let c = 10, d = 20;

// Sin son numericos se suman, pero no se concatenan

let concatenacion = a.toString() + b.toString();

console.log(concatenacion);