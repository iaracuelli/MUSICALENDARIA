// controller.js:  Aquí va la lógica de negocio para la entidad "artist".
// Se encarga de comunicarse con la capa de datos (DB/mysql.js) y devolver resultados
// al router, que luego responde al cliente HTTP.

const db = require('../../DB/mysql'); // Importa las funciones para operar con MySQL.
const TABLA = 'artist'; // Nombre de la tabla en la base de datos.

// --- READ: listar todos los artistas ---
async function listarArtistas() {
    // Devuelve todos los registros de la tabla "artist"
    return db.listar(TABLA);
}

// --- READ: obtener un artista por ID ---
async function obtenerArtista(id) {
    // Busca en la tabla "artist" el registro cuyo id coincida
    return db.obtener(TABLA, id);
}

// --- CREATE: agregar un artista ---
async function agregarArtista(data) {
    // Inserta un nuevo artista en la tabla "artist".
    // db.agregar usa "INSERT ... ON DUPLICATE KEY UPDATE", por lo que
    // si el ID existe lo actualiza.
    return db.agregar(TABLA, data);
}

// --- DELETE: eliminar un artista ---
async function eliminarArtista(data) {
    // Borra un artista según el id provisto en data.id
    return db.eliminar(TABLA, data);
}

/*
  actualizar(id, data):
  - Antes usábamos db.agregar({ ...data, id }) que intenta INSERT ... ON DUPLICATE KEY UPDATE.
  - Eso falla si algunos campos obligatorios (ej. nombre) no están presentes en 'data' porque MySQL intenta insertar.
  - Aquí hacemos un UPDATE explícito: UPDATE artist SET ... WHERE id = ?
  - Luego hacemos un SELECT para devolver el registro actualizado (útil para el frontend).
*/
async function actualizar(id, data) {
    // 1) Ejecutar UPDATE (data es un objeto con las columnas a modificar)
    // Usamos queryRaw para poder ejecutar SQL con placeholders.
    // La librería mysql permite 'SET ?' con un objeto para reemplazar columnas.
    await db.queryRaw('UPDATE artist SET ? WHERE id = ?', [data, id]);

    // 2) Obtener y devolver el artista actualizado (primera fila)
    const actualizado = await db.queryRaw('SELECT * FROM artist WHERE id = ?', [id]);
    return actualizado;
}

// Exporta las funciones para que el router las use
module.exports = {
    listarArtistas,
    obtenerArtista,
    agregarArtista,
    eliminarArtista,
    actualizar // exportamos actualizar para el PUT
};
