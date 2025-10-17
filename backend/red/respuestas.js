// Función para respuestas exitosas
exports.success = function (req, res, mensaje = '', status = 200) {
    // Armamos un JSON estándar con:
    // - error: false → indica que no hubo error
    // - status: el código HTTP (ej: 200, 201, etc.)
    // - body: el contenido que queremos devolver (mensaje o datos)
    res.status(status).send({
        error: false,
        status: status,
        body: mensaje
    });
}

// Función para respuestas con error
exports.error = function (req, res, mensaje = 'Error Interno', status = 500) {
    // Armamos un JSON estándar con:
    // - error: true → indica que hubo un error
    // - status: el código HTTP (ej: 400, 500, etc.)
    // - body: el mensaje de error
    res.status(status).send({
        error: true,
        status: status,
        body: mensaje
    });
}


//Este archivo define dos funciones reutilizables (success y error) para dar respuestas uniformes al frontend.
//  En vez de devolver cualquier cosa, siempre mandás un objeto con:

    //error (true/false)
    //status (código HTTP)
    //body (el contenido real: datos o mensaje de error).



//respuestas.js: helper uniforme para enviar { error, status, body } y evita duplicar código.