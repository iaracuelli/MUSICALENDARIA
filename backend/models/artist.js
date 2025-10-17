const TABLA = 'artist';

module.exports = function (dbInyectada) {
    let db = dbInyectada;

    if (!db) {
        db = require('../DB/mysql');  // usa tu conector a MySQL
    }

    function listar() {
        return db.listar(TABLA);
    }

    function obtener(id) {
        return db.obtener(TABLA, id);
    }

    function agregar(body) {
        return db.agregar(TABLA, body);
    }

    function actualizar(body) {
        return db.actualizar(TABLA, body);
    }

    function eliminar(id) {
        return db.eliminar(TABLA, id);
    }

    return {
        listar,
        obtener,
        agregar,
        actualizar,
        eliminar,
    };
};
