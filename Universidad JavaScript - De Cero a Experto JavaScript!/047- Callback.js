function miFuncion1(){
    console.log('funcion1')
}

function miFuncion2(){
    console.log('funcion2')
}

miFuncion2();
miFuncion1();

//Funciones tipo callback

function imprimir(mensaje){
    console.log(mensaje);
} //funcion de tipo callback, por su firma de uso

function sumar(op1, op2, funcionCallback){
    let res = op1 + op2;
    funcionCallback(`Resultado: ${res}`);
}

sumar(5, 3, imprimir);// no hace falta el parentesis porque se toma como objeto

