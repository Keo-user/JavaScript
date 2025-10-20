let miPromesa = new Promise((resolved, rejected) =>{
    //en el parametro resolved pasaremos la funcion que se ejecutara si la promesa se cumple, mientras que en rejected la funcion que se llamara en el caso de que no, pasados como parametros las funciones callBack

    let expresion = true;

    //si la expresion es verdadera
    if(expresion){
        resolved('Resolvio Correcto');
    }else{
        rejected('Se produjo un error');
    }
});


// miPromesa.then(
//     valor => console.log(valor),
//     error => console.log(error)

//     //le pasamos estas funciones flecha como parametros
// );

// miPromesa.then(valor => console.log(valor)).catch(error =>console.log(error));

let promesa = new Promise((resolver) => {
    // console.log('Inicio Promesa');
    setTimeout(() => resolver('saludos con promesa y timeout'), 3000);
    // console.log('Fin Promesa');
});

//promesa.then(valor => console.log(valor));

async function miFuncionConPromesa(){
    return 'saludos con promesa y async';
}

// miFuncionConPromesa().then(valor => console.log(valor));

// async/await

async function funcionConPromesaYAwait(){
    let miPromesa = new Promise(resolver =>{
        resolver('Promesa con Await');
    })

    console.log(await miPromesa);
}

// funcionConPromesaYAwait();

//promesas, await, async y setTimeout

async function funcionConPromesaAwaityTimeout(){
    let miPromesa = new Promise(resolver => {
        setTimeout(()=> resolver('Promesa con await y timeout'), 3000);
    });

    console.log(await miPromesa);
}

funcionConPromesaAwaityTimeout();
