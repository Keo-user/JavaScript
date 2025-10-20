'use strict'//lo ponemos en modo estricto para que si o si debamos declarar variables
try{
    x = 10;
}catch(error){
    console.log(error);
}finally{
    //este bloque se ejecuta si o si, sin imporatar que, finally{}
    console.log('termina la revision de errores');
}// de esta manera el programa se sigue ejecutando igual con el error presente y no se detiene de manera adbrupta

let resultado = 5;

try{

    if (isNaN(resultado)) throw 'No es un numero';
    else if( resultado == '')throw 'Es una cadena vacia';
    else if(resultao >= 0) throw 'Valor Positivo';
}catch(error){
    console.log(error);
    console.log(error.name);
    console.log(error.message);
}finally{
    console.log('Termina revision de errores')
}