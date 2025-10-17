// Importamos el paquete mysql y nuestra configuración (usuario, clave, DB, host)
const mysql = require('mysql');
const config = require('../config');

// Configuración de conexión a MySQL
const dbconfig = {
    host: config.mysql.host,
    user: config.mysql.user,
    password: config.mysql.password,
    database: config.mysql.database,
};

let conexion; // Variable global donde se guarda la conexión activa

// Función para conectar/reconectar con MySQL
function conMysql() {
    conexion = mysql.createConnection(dbconfig);

    // Intentamos conectar
    conexion.connect((err) => {
        if (err) {
            console.log('[db err]', err);
            // Si falla, reintenta cada 200ms
            setTimeout(conMysql, 200);
        } else {
            console.log('DB Conectada!!');
        }
    });

    // Si la conexión se pierde, la reintentamos
    conexion.on('error', err => {
        console.log('[db err]', err);
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            conMysql();
        } else {
            throw err; // Otros errores, los lanzamos
        }
    });
}

// Llamamos a la función apenas arranca el proyecto
conMysql();

// --- FUNCIONES CRUD ---

// SELECT * FROM tabla
function listar(tabla) {
    return new Promise((resolve, reject) => {
        conexion.query(`SELECT * FROM ${tabla}`, (error, result) => {
            return error ? reject(error) : resolve(result);
        });
    });
}

// SELECT * FROM tabla WHERE id = ...
function obtener(tabla, id) {
    return new Promise((resolve, reject) => {
        conexion.query(`SELECT * FROM ${tabla} WHERE id=${id}`, (error, result) => {
            return error ? reject(error) : resolve(result);
        });
    });
}

// INSERT ... ON DUPLICATE KEY UPDATE
// Inserta un registro y si ya existe (por PK/unique), lo actualiza
function agregar(tabla, data) {
    return new Promise((resolve, reject) => {
        conexion.query(
            `INSERT INTO ${tabla} SET ? ON DUPLICATE KEY UPDATE ?`,
            [data, data],
            (error, result) => {
                if (error) return reject(error);
                // Retornamos el id insertado
                resolve({ ...result, insertId: result.insertId });
            }
        );
    });
}

// DELETE FROM tabla WHERE id = ?
function eliminar(tabla, data) {
    return new Promise((resolve, reject) => {
        conexion.query(`DELETE FROM ${tabla} WHERE id = ?`, data.id, (error, result) => {
            return error ? reject(error) : resolve(result);
        });
    });
}

// SELECT * FROM tabla WHERE ?
function query(tabla, consulta) {
    return new Promise((resolve, reject) => {
        conexion.query(`SELECT * FROM ${tabla} WHERE ?`, consulta, (error, result) => {
            return error ? reject(error) : resolve(result[0]);
        });
    });
}

// Ejecutar cualquier SQL crudo
function queryRaw(sql, valores) {
    return new Promise((resolve, reject) => {
        conexion.query(sql, valores, (error, results) => {
            if (error) return reject(error);
            resolve(results); // devolvemos todas las filas
        });
    });
}

function ejecutar(sql, valores) {
  return new Promise((resolve, reject) => {
    conexion.query(sql, valores, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

// Exportamos las funciones
module.exports = {
    listar,
    obtener,
    agregar,
    eliminar,
    query,
    queryRaw,
    ejecutar
};



//Se conecta a MySQL y se reconecta si la conexión se pierde
//Expone funciones reutilizables (listar, obtener, agregar, eliminar, query, queryRaw)
//Se usa desde los controllers de los módulos (ej: espectaculos/controller.js) para acceder a la base



//conMysql() : crea y reconecta la conexión si se cae.
//listar(tabla) : SELECT * FROM tabla
//obtener(tabla, id) : SELECT * FROM tabla WHERE id=...
//agregar(tabla, data) : INSERT INTO tabla SET ? ON DUPLICATE KEY UPDATE ? (usa la forma ? del driver para prevenir inyección)
//eliminar(tabla, data) : DELETE FROM tabla WHERE id = ?
//query(tabla, consulta) : SELECT * FROM tabla WHERE ? y devuelve el primer elemento
//queryRaw(sql, valores) : ejecutar SQL sin envolver en tabla