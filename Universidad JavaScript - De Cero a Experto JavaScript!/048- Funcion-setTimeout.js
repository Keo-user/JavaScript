//llamadas asincronas con la funcion setTimeout


function miFuncionCallBack(){
    console.log('saludo asincrono despues de 3s');
}

setTimeout(miFuncionCallBack, 3000 )//el primer parametro corresponde a la funcion callback, mientras que el segundo parametro corresponde al tiempo que se espera en milisegundos