// backend/utils/errors.js

// Función para crear errores personalizados
function error(message, code){
    // Creamos un objeto Error de JavaScript
    const e = new Error(message);

    // Si se pasa un código de estado, lo agregamos al objeto
    if(code){
        e.statusCode = code; // ej: 400, 401, 404
    }

    // Retornamos el error listo para lanzar
    return e;
}

// Exportamos la función
module.exports = error;


//Este módulo permite crear errores personalizados con mensaje y código de estado.
//Se usa cuando querés forzar un error en tus controladores.