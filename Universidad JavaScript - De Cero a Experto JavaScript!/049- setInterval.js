//llama varias veces la funcion segun un intervalo dado

let reloj = () => {
    let fecha = new Date();//el objeto date da la fecha actual
    console.log(`${fecha.getHours()}:${fecha.getMinutes()}:${fecha.getSeconds()}`);
}

setInterval(reloj, 1000);//la llamara cada un segundo, 1000milisegundos