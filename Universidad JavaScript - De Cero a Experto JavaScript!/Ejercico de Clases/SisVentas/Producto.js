class Producto{

    static contadorProductos = 0;

    constructor(nombre, precio){
        this._nombre = nombre;
        this._precio = precio;
        this._idProducto = ++Producto.contadorProductos;
    }

    get nombre(){
        return this._nombre
    }

    set nombre(nombre){
        this._nombre = nombre;
    }

    get precio(){
        return this._precio;
    }

    set precio(precio){
        this._precio = precio;
    }

    get idProducto(){
        return this._idProducto;
    }

    toString(){
        return `idProducto: ${this.idProducto}\nnombre: ${this._nombre}\nprecio: ${this._precio} `
    }
}

let producto1 = new Producto('Camiseta', 100);
let producto2 = new Producto('Pantalon', 100);


class Orden{

    static contadorOrdenes = 0;
    static get MAX_PRODUCTOS(){
        return 5; //simula una constante
    }

    constructor(){
        this._idOrden = ++Orden.contadorOrdenes;
        this._productos = [];
        //this._productosAgregados = 0;
    }

    get idOrden(){
        return this._idOrden;
    }

    agregarProducto(producto){

        if (this._productos.length < Orden.MAX_PRODUCTOS){
            this._productos.push(producto);//el metodo push sirve para agregar contenido a un array
            //this._productos[this._productosAgregados++] = producto; metodo opcional
        }else{
            console.log('ocurrio un error o alcanzaste el maximo de productos(5)');
        }
    }

    calcularTotal(){
        let totalVenta = 0;
        for(let producto of this._productos){
            totalVenta += producto.precio;// total venta se incrementa en el valor del precio producto
        }

        return totalVenta;
    }

    mostrarOrden(){
        let productosOrden = '';
        for(let producto of this._productos){
            productosOrden += '\n{'+ producto.toString() + '}';
        }

        console.log(`Orden: ${this._idOrden} Total: ${this.calcularTotal()} Productos: ${productosOrden}`)
    }
}

let orden1 = new Orden();
orden1.agregarProducto(producto1);
orden1.agregarProducto(producto2);

orden1.mostrarOrden();