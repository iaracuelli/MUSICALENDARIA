//routes.js: endpoints HTTP (usa respuesta.success para respuesta uniforme)

const express = require('express')
const respuesta = require('../../red/respuestas')
const controlador = require('./controller')

const router = express.Router()

// GET /api/espectaculos
router.get('/', async (req, res, next) => {
    try {
        const shows = await controlador.listar()
        respuesta.success(req, res, shows, 200)
    } catch (err) {
        next(err)
    }
})

// POST /api/espectaculos
router.post('/', async (req, res, next) => {
    try {
        const nuevo = await controlador.agregar(req.body)
        respuesta.success(req, res, nuevo, 201)
    } catch (err) {
        next(err)
    }
})

//GET solo del artista
router.get('/por-artista/:id', async (req, res, next) => {
    try {
        const shows = await controlador.listarPorArtista(req.params.id);
        respuesta.success(req, res, shows, 200);
    } catch (err) {
        next(err);
    }
});

//PUT para editar un show
router.put('/:id', async (req, res, next) => {
    try {
        const result = await controlador.actualizar(req.params.id, req.body);
        respuesta.success(req, res, result, 200);
    } catch (err) { next(err); }
});

//  DELETE para eliminar un show
router.delete('/:id', async (req, res, next) => {
    try {
        const result = await controlador.eliminar(req.params.id);
        respuesta.success(req, res, result, 200);
    } catch (err) { next(err); }
});



module.exports = router
