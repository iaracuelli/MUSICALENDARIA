// Archivo central de configuración de la app
module.exports = {
    // Configuración de la aplicación
    app: {
        port: 3000 // Puerto donde corre el servidor Express
    },

    // Configuración de la base de datos MySQL
    mysql: {
        host: 'localhost',       // Servidor MySQL
        user: 'musical_user',    // Usuario MySQL
        password: 'musical123',  // Contraseña del usuario
        database: 'musicalendaria' // Nombre de la base de datos
    },

    // Configuración para JWT (autenticación con tokens)
    jwt: {
        secret: 'claveSecreta' // Clave privada para firmar/verificar tokens
    }
};
