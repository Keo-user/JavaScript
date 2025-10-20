// Concatenacion de Cadenas JS

let cadena1 = 'Hola';
let cadena2 = 'Mundo';
let cadena3 = cadena1+' '+cadena2;

console.log(cadena3);

// String Interpolation, se usan comillas inversas y puedes referenciar variables con ${variable}, y se concatenan sin necesidad de usar el + sobrecargado para ello

let cadena4 = `${cadena1} ${cadena2}`;

console.log(cadena4);