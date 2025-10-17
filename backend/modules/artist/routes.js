// routes.js: Define los endpoints HTTP de la entidad "artist".
// Usa el controlador para la lógica y respuesta.success para respuestas uniformes.

const express = require('express');
const respuesta = require('../../red/respuestas'); // Helper que da formato {error, status, body}
const controlador = require('./controller');       // Lógica de negocio del artista

const router = express.Router(); // Crea un router de Express

// --- Rutas disponibles ---
// GET    /api/artistas/          -> listar todos los artistas
// GET    /api/artistas/:id       -> obtener un artista por id
// POST   /api/artistas/          -> crear un artista
// DELETE /api/artistas/          -> eliminar un artista (por body.id)
// PUT    /api/artistas/:id       -> actualizar un artista existente

router.get('/', listar);
router.get('/:id', obtener);
router.post('/', agregar);
router.delete('/', eliminar);

// Endpoint para actualizar un artista específico
router.put('/:id', async (req, res, next) => {
    try {
        // Llama a la lógica de negocio para actualizar (controller.actualizar)
        // req.params.id => ID del artista desde la URL
        // req.body      => Campos a actualizar (bio, foto, etc.)
        const actualizado = await controlador.actualizar(req.params.id, req.body);
        // Envía respuesta con status 200 y los datos devueltos por DB
        respuesta.success(req, res, actualizado, 200);
    } catch (err) {
        // Si ocurre un error, lo pasa al middleware de errores global
        next(err);
    }
});

// --- Funciones manejadoras ---
// Todas usan try/catch y next(err) para que el middleware de errores global
// (middleware/errors.js) capture y devuelva un JSON uniforme.

async function listar(req, res, next) {
    try {
        const artistas = await controlador.listarArtistas();
        respuesta.success(req, res, artistas, 200);
    } catch (err) {
        next(err);
    }
}

async function obtener(req, res, next) {
    try {
        // req.params.id es el id tomado de la URL
        const artista = await controlador.obtenerArtista(req.params.id);
        respuesta.success(req, res, artista, 200);
    } catch (err) {
        next(err);
    }
}

async function agregar(req, res, next) {
    try {
        // req.body contiene los campos enviados por el cliente (nombre, usuario, etc.)
        const artista = await controlador.agregarArtista(req.body);
        respuesta.success(req, res, artista, 201);
    } catch (err) {
        next(err);
    }
}

async function eliminar(req, res, next) {
    try {
        // Para eliminar, el cliente debe enviar { id: <valor> } en el body
        const resultado = await controlador.eliminarArtista(req.body);
        respuesta.success(req, res, resultado, 200);
    } catch (err) {
        next(err);
    }
}

// Exporta el router para que server.js lo monte en /api/artistas
module.exports = router;
