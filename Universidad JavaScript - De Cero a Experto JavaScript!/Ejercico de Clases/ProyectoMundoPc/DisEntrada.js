class DispositivoEntrada{

    constructor(tipoEntrada, marca){
        this._tipoEntrada = tipoEntrada;
        this._marca = marca;
    }

    get tipoEntrada(){
        return this._tipoEntrada;
    }

    set tipoEntrada(tipoEntrada){
        this._tipoEntrada = tipoEntrada;
    }

    get marca(){
        return this._marca = this.marca;
    }

    set marca(marca){
        this._marca = marca;
    }
}

class Raton extends DispositivoEntrada{
    
    static contadorRatones = 0;

    constructor(tipoEntrada, marca){
        super(tipoEntrada, marca)
        this._idRaton = ++Raton.contadorRatones; 
    }

    get idRaton(){
        return this._idRaton;
    }

    toString(){
        return `idRaton: ${this._idRaton}, Tipo: ${this._tipoEntrada}, Marca: ${this._marca}`;
    }
}

class Teclado extends DispositivoEntrada{

    static contadorTeclado = 0;

    constructor(tipoEntrada, marca){
        super(tipoEntrada, marca);
        this._idTeclado = ++Teclado.contadorTeclado;
    }

    get idTeclado(){
        return this._idTeclado;
    }

    toString(){
        return `Teclado: ${this._idTeclado}, Tipo: ${this._tipoEntrada}, Marca: ${this._marca}`;
    }
}

class Monitor{

    static contadorMonitores = 0;

    constructor(marca, tamaño){
        this._marca = marca;
        this._tamaño = tamaño;
        this._idMonitor = ++Monitor.contadorMonitores;
    }

    get idMonitor(){
        return this._idMonitor;
    }

    get marca(){
        return this._marca;
    }

    set marca(marca){
        this._marca = marca;
    }

    get tamaño(){
        return this._tamaño;
    }

    set tamaño(tamaño){
        this._tamaño = tamaño;
    }

    toString(){
        return `Monitor: ${this._idMonitor}, Marca: ${this._marca}, Tamaño: ${this._tamaño}`;
    };
}

class Computadora{

    static contadorComputadoras = 0;

    constructor(nombre, monitor, teclado, raton){
        this._nombre = nombre;
        this._monitor = monitor;
        this._teclado = teclado;
        this._raton = raton;
        this._idComputadoras = ++Computadora.contadorComputadoras;
    }

    get nombre(){
        return this._nombre;
    }
    get monitor(){
        return this._monitor;
    }
    get teclado(){
        return this._teclado;
    }
    get raton(){
        return this._raton;
    }

    set nombre(nombre){
        this._nombre = nombre;
    }
    set monitor(monitor){
        this._monitor = monitor;
    }
    set teclado(teclado){
        this._tecladp = teclado;
    }
    set raton(raton){
        this._raton = raton;
    }

    toString(){
        return`\nComputadora: ${this._idComputadoras}\nNombre: ${this._nombre}\nMonitor: [${this._monitor}]\nTeclado:[${this._teclado}]\nRaton:[${this._raton}]`;
    }
}

class Orden{

    static contadorOrdenes = 0;

    constructor(){
        this._idOrden = ++Orden.contadorOrdenes;
        this._computadoras = [];
    }

    get idOrden(){
        return this._idOrden;
    }

    agregarComputadora(compu){
        this._computadoras.push(compu);
    }

    mostrarOrden(){
        let compusOrden = '';
        for(let compu of this._computadoras){
            compusOrden += `\n[${compu}]`
        }

        console.log(`Orden: ${this.idOrden}\nComputadoras:\n${this._computadoras}`)
    }
}

let raton1 = new Raton('USB', 'Logitech');
let raton2 = new Raton('BLUETOOTH', 'Phillips');
let raton3 = new Raton('USB', 'Yetti');

let teclado1 = new Teclado('BLUETOOTH', 'Phillips');
let teclado2 = new Teclado('USB', 'Yetti');
let teclado3 = new Teclado('USB', 'Logitech');

let monitor1 = new Monitor('Phillips', '24cm');
let monitor2 = new Monitor('Yetti', '34cm');
let monitor3 = new Monitor('Logitech', '56cm')

let compu1 = new Computadora('HP', monitor2, teclado1, raton3);
let compu2 = new Computadora('Lenovo', monitor1, teclado2, raton1);
let compu3 = new Computadora('Winx', monitor3, teclado3, raton2);

let orden1 = new Orden()

orden1.agregarComputadora(compu2);
orden1.agregarComputadora(compu1);

orden1.mostrarOrden()