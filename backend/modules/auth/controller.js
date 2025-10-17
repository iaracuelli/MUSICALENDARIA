//controller.js: lógica de negocio (p. ej. forzar hashing, crear artista, etc.)

const bcrypt = require('bcrypt');
const token = require('./token');
const authDB = require('../../DB/mysql');
const artistController = require('../artist/controller'); // usamos el módulo artist

const TABLA = 'auth';

async function login(usuario, password) {
    
    // versión personalizada:
    const sql = `SELECT * FROM ${TABLA} WHERE usuario = ? OR email = ? LIMIT 1`;
    const valores = [usuario, usuario];

    //queryRaw devuelve un array de filas
    const filas = await authDB.queryRaw(sql, valores);
    const user = filas[0];

    if (!user) {
        throw new Error('Usuario o email no registrado');
    }

    console.log('usuario recibido', usuario);
    console.log('pass recibida: ', password);
    console.log('Registro de usuario obtenido:', user);


    const valido = await bcrypt.compare(password, user.password);
    if (!valido) {
        throw new Error('Contraseña incorrecta');
    }

    const nuevoToken = token.asignarToken({ id: user.id, usuario: user.usuario });

    return {
        token: nuevoToken,
        id: user.id
    };
}


async function registro(data) {
    // 1. Guardar artista y obtener su ID generado
    const artistaGuardado = await artistController.agregarArtista({
        nombre: data.nombre,
        email: data.email
    });

    const artistaId = artistaGuardado.insertId;

    // 2. Guardar credenciales usando ese ID
    const authData = {
        id: artistaId,
        usuario: data.usuario,
        email: data.email,
        password: await bcrypt.hash(data.password.toString(), 5)
    };

    const authInsert = await authDB.agregar(TABLA, authData);

    // 3. Devolver mensaje personalizado
    return {
        mensaje: "Artista registrado correctamente.",
        insertId: authInsert.insertId || artistaId
    };
}


module.exports = {
    login,
    registro
};


//login(usuario, password):
    //busca fila en auth por usuario o por email (consulta SELECT ... WHERE usuario = ? OR email = ? LIMIT 1).

//si existe compara bcrypt.compare(password, data.password).
//si OK → token.asignarToken({id, usuario}) y devuelve { token, id }.

//registro(data):
    //crea artista (artistController.agregarArtista({ nombre, email }))
    //obtiene insertId (ID autogenerado del artista)
    //agrega fila en auth con id: artistaId, usuario, password (hashed)

//Qué mostrar en la demo: el registro crea dos filas (artist + auth) y reutiliza insertId.