// redondeo y truncado

let numero = 8.5, redondeo, truncado;

// Redondeo = Math.round() redondea el valor entero mas cercano
// .5 o superior, redondea al valor entero superior mas cercano, en caso de que sea < .5, se redondea al entero, ej = 8.4, redondeado seria 8, y 8.5, redondeado seria 9

redondeo = Math.round(numero);
console.log(redondeo);

// truncado, Math.trunc(), elimina la parte decimal

truncado = Math.trunc(numero);
console.log(truncado);