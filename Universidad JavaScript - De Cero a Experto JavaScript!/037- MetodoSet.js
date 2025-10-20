let persona = {

    // Estos son propiedades y se definen de esta manera, propiedad: valor
    nombre: 'Jorge',
    apellido: 'Alvarez',
    email: 'nose@gmail.com',
    edad: 19,
    idioma: 'es',

    get lang(){
        return this.idioma.toUpperCase //nos retorna la cadena en mayusculas
    },

    
    set lang(lang){
        this.idioma = lang.toUpperCase();
    },

    // Estos son metodos
    get bnombreCompleto(){
        return `${this.nombre} ${this.apellido}`;
    }
}

console.log(persona.lang);
// esto manda a llamar el metodo set y se pasa al parametro lang de dicho metodo
persona.lang = 'en';
console.log(persona.lang);
console.log(persona.idioma);