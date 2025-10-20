//miFuncionFlecha();//no funcionara el


let miFunsion = function miFuncion(){
    console.log('saludos desde mi funcion');
}

// let miFuncionFlecha = () => {
//     console.log('saludos desde mi funcion flecha');
// }//no apñica el hoisting (usar antes de definir)

const miFuncionFlecha = () => {
    console.log('saluoos');
}

const saludar = () => {
    return 'Saludos desde funcion flecha'
}

const saludar1 = () => 'Saludos desde funcion flecha';

const regresaObjeto = () => ({nombre: 'Juan', apellido: 'Jolines'});

const funcionConParametro = mensaje => console.log(mensaje);// si solo vamos a usar un parametro podemos no usar parentesis y funciona igual

// miFuncionFlecha();

console.log(saludar());

console.log(regresaObjeto());

funcionConParametro('ola');

const funcionConVariosParametros = (op1, op2) => op1 + op2;

console.log(funcionConVariosParametros(1, 2));