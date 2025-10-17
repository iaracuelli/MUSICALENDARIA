// Importamos las dependencias principales
const express = require('express');   // Framework para crear el servidor web y manejar rutas
const cors = require('cors');         // Middleware para permitir solicitudes desde otros orígenes (CORS)
const path = require('path');         // Módulo de Node.js para manejar rutas de archivos

// Importamos nuestro middleware de manejo de errores (archivo propio en /middleware/errors.js)
const errores = require('./middleware/errors');

// Creamos la aplicación Express
const app = express();

// Definimos el puerto, primero intenta usar el definido en variables de entorno (process.env.PORT),
// si no existe, usa el 3000
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES GLOBALES ---
// Habilitamos CORS para que el frontend pueda comunicarse con este backend sin bloqueos
app.use(cors());

// Permite que Express entienda cuerpos JSON en las peticiones (req.body)
app.use(express.json());

// Servimos los archivos estáticos (HTML, CSS, JS del frontend) desde la carpeta frontend
// Ejemplo: http://localhost:3000/cartelera.html
app.use(express.static(path.join(__dirname, '../frontend')));

// --- RUTAS DE LA API ---
// Conectamos los módulos (cada uno tiene su propio index.js que exporta las rutas)
app.use('/api/auth', require('./modules/auth'));          // Rutas de autenticación
app.use('/api/artistas', require('./modules/artist'));    // Rutas de artistas
app.use('/api/espectaculos', require('./modules/espectaculos')); // Rutas de espectáculos

// Hacemos pública la carpeta "img" para poder servir imágenes
// Ejemplo: http://localhost:3000/img/archivo.jpg
app.use('/img', express.static(path.join(__dirname, 'img')));

// --- MANEJO DE ERRORES ---
// Cualquier error que ocurra en el backend pasa por este middleware final
app.use(errores);

// --- INICIO DEL SERVIDOR ---
// Ponemos a escuchar el servidor en el puerto indicado
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});



//Monta middlewares globales (cors, express.json)
//Sirve archivos frontend estáticos y la carpeta de imágenes
//Monta las rutas de API (/api/...)
//Maneja errores de manera centralizada con errores.js
//Arranca el servidor en el puerto configurado


//app.use(cors()); , app.use(express.json()); 
//app.use(express.static(path.join(__dirname, '../frontend'))) → sirve las páginas estáticas (cartelera.html, dashboard.html, etc.).

//app.use('/img', express.static(path.join(__dirname, 'img'))) → hace accesible http://localhost:3000/img/...

//monta rutas: app.use('/api/auth', require('./modules/auth')), etc.

//middleware de errores al final