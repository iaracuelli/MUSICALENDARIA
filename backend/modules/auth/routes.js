//routes.js: endpoints HTTP (usa respuesta.success para respuesta uniforme)

const express = require('express');
const router = express.Router();
const auth = require('./controller'); // ya está dentro del mismo módulo
const respuesta = require('../../red/respuestas');

router.post('/login', async (req, res, next) => {
    try {
        const { usuario, password } = req.body;
        const resultado = await auth.login(usuario, password);
        respuesta.success(req, res, resultado, 200);
    } catch (err) {
        next(err);
    }
});


router.post('/registro', async (req, res, next) => {
    try {
        const resultado = await auth.registro(req.body);
        respuesta.success(req, res, resultado.mensaje, 201);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
