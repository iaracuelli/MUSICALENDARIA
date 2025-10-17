const jwt = require('jsonwebtoken');
const config = require('../../config');
const error = require('../../utils/errors');

const secret = config.jwt.secret;

function asignarToken(data) {
    return jwt.sign(data, secret);
}

function verificarToken(token) {
    return jwt.verify(token, secret);
}

const chequearToken = {
    confirmarToken: function (req) {
        const decodificado = decodificarCabecera(req);
        if (decodificado.id !== id) {
            throw error('No tienes privilegios para hacer esto.', 401);
        }
    }
};

function obtenerToken(autorizacion) {
    if (!autorizacion) {
        throw error('No viene token', 401);
    }

    if (autorizacion.indexOf('Bearer') === -1) {
        throw error('Formato inválido', 401);
    }

    return autorizacion.replace('Bearer ', '');
}

function decodificarCabecera(req) {
    const autorizacion = req.headers.authorization || '';
    const token = obtenerToken(autorizacion);
    const decodificado = verificarToken(token);
    req.user = decodificado;
    return decodificado;
}

module.exports = {
    asignarToken,
    chequearToken
};
