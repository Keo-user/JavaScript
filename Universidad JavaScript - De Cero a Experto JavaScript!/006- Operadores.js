// Operadores Aritmeticos

let a, b, c, d, e, f;

//Suma
a = 3 + 4;
console.log(a);

//Resta
b = 6-2;
console.log(b);

// Multiplicacion
c = a*2
console.log(c);

// Division
d = b / 2.5;
console.log(d);
console.log(typeof d);

// Modulo
e = 9 % 2;
console.log(e);

// Potencia
f = 2**3
console.log(f);

// Operadores Incremento / Decremento
let g, h, i;

g = 0;

// Preincremento
++g;
console.log(g);
// Posrdecremento
g++;
// luego de haberse ya utilizado aumentara su valor, por eso es post-decremento
console.log(g);

// lo mismo aplica para el decremento, solo que decrece

// Operadores de asignacion


// Asignacion =
let miNumero = 10;
console.log(miNumero);

// Asignacion Compuesta +=

miNumero += 5;
console.log(miNumero)

// Asignacion Compuesta -=
miNumero -=3;
console.log(miNumero);

// *=
miNumero *=2;
console.log(miNumero);

// %=
miNumero %= 5;
console.log(miNumero);

// **=
miNumero **= 3;
console.log(miNumero);

// Operadoresde comparacion

let variable = 5;
let variable2 = "5";

console.log(variable);
console.log(variable2);

//  operador igualdad ==
// (solo compara valores), y hace una conversion si es necesario
console.log("variable == variable2 - >", variable == variable2);

// string interpolation
console.log(`${variable} == ${variable2} -> ${variable == variable2}`)

console.log("variable === variable2 -> ", variable === variable2);

// aca usaremos las comillas inveras simples para que podeamos concatenar el valor de una variable en una cadena sin necesidad de separarlas por comas y estar dentro de la misma string

// string interpolation
console.log(`${variable} === ${variable2} -> ${variable === variable2}`);

// distinto de !=

console.log(`${variable} != ${variable2} -> ${variable != variable2}`)

// disntinto exacto
console.log(`${variable} != ${variable2} -> ${variable !== variable2}`)

// luego estar mayor que, mayor o igual que, menor que y menor o igual que (>, >=, <, <=)

// operadores logicos
let tru = true;
let fal = false;

// && (and o Y)
console.log(`${tru} && ${tru} -> ${tru && tru}`)
console.log(`${tru} && ${fal} -> ${tru && fal}`)
console.log(`${fal} && ${tru} -> ${fal && tru}`)
console.log(`${fal} && ${fal} -> ${fal && fal}`)

// || (or o O)
console.log(`${tru} || ${tru} -> ${tru || tru}`)
console.log(`${tru} || ${fal} -> ${tru || fal}`)
console.log(`${fal} || ${tru} -> ${fal || tru}`)
console.log(`${fal} || ${fal} -> ${fal || fal}`)

// ! (not o No)
console.log(`!${tru} -> ${!tru}`)
console.log(`!${fal} -> ${!fal}`)

// valor dentro de rango (<, > con uso de logicos)

let minimo = 0;
let maximo = 5
let dato = 3;
let dentroRango = dato >= minimo && dato <= maximo;


// verdadero ya que el 3 es mayor que 0 y menor que 5
console.log(dentroRango);

