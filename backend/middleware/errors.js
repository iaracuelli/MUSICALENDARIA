// Middleware para manejar errores de forma centralizada
function errores(err, req, res, next) {
    // Log en consola (útil para debug en el servidor)
    console.error('[Error]', err);

    // Si el error tiene un statusCode definido, lo usamos; si no, 500 (error interno)
    const status = err.statusCode || 500;

    // Mensaje amigable, si el error no tiene mensaje usamos uno genérico
    const mensaje = err.message || 'Error interno del servidor';

    // Respondemos en formato JSON para el frontend
    res.status(status).json({
        error: true,
        mensaje
    });
}

// Exportamos el middleware para usarlo en server.js
module.exports = errores;



//Es un middleware final (se coloca al final de las rutas en server.js)
//Captura cualquier error que ocurra en el backend
//Devuelve una respuesta JSON uniforme: { error: true, mensaje: "..." }
//Permite que el frontend reciba errores bien formateados en lugar de que el servidor se caiga o devuelva HTML genérico



//middleware/errors.js: middleware final app.use(errores) que captura excepciones y formatea respuesta 
// (importantísimo para demo: maneja errores y los muestra amigablemente).