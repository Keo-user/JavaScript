// Alcance de variables en JS

let variableGlobal = 5;

// podemos modificar el valor, se utiliza fuera o dentro de una funcion, su alcance dura hasta el fin del programa

function miFuncion(varibleLocal){

    // esta variable solo esta definida mientras dure la funcion, cuando esta acabe la variable local se borra de memoria
    console.log(varibleLocal);

    // como la otra variable es global, la podemos usar donde sea, incluso podemos cambiar su valor dentro de la funcion

    variableGlobal = 20;

    // No podemos redefinir una variable global (let)
    // let variableGlobal = 30;
}