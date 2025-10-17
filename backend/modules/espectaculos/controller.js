//controller.js: lógica de negocio (p. ej. forzar hashing, crear artista, etc.)

const db = require('../../DB/mysql')
const TABLA = 'espectaculos'

// Devuelve todos los espectáculos
async function listar() {
    const sql = `
    SELECT e.*, a.nombre AS artista_nombre
    FROM espectaculos e
    LEFT JOIN artist a ON e.artist_id = a.id
  `;
  return db.queryRaw(sql);   
}

// Agrega un nuevo espectáculo
async function agregar(data) {
    return db.agregar(TABLA, data)
}

async function listarPorArtista(id) {
    return db.queryRaw('SELECT * FROM espectaculos WHERE artist_id = ?', [id]);
}

async function actualizar(id, data) {
    return db.ejecutar('UPDATE espectaculos SET ? WHERE id = ?', [data, id]);
}

async function eliminar(id) {
    return db.query('DELETE FROM espectaculos WHERE id = ?', [id]);
}

module.exports = {
    listar,
    agregar,
    listarPorArtista,
    actualizar,       
    eliminar  
}
