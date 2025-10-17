// Esta función se ejecuta cuando la página carga
document.addEventListener('DOMContentLoaded', () => {

  // Obtenemos el token y el ID del artista desde localStorage
  const token = localStorage.getItem('token');
  const artistaId = localStorage.getItem('artistaId');

  // Si no hay token o id, redirigimos al login
  if (!token || !artistaId) {
    window.location.href = 'login.html'; // seguridad basica
    return;
  }

  // Si hay token e id, cargamos los datos del perfil al backend
  cargarPerfil(artistaId, token);

  // Cargamos la lista de presentaciones del artista
  cargarPresentaciones(artistaId);

  // Agregamos evento al botón de cerrar sesion
  document.getElementById('logout').addEventListener('click', () => {
    // Eliminamos datos del localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('artistaId');

    // Redirigimos a cartelera
    window.location.href = 'cartelera.html';
  });

  // --- Evento para guardar cambios del formulario de perfil ---
  //  Este bloque toma los valores de bio / instagram / spotify / foto y hace PUT al backend
  document.getElementById('formPerfil').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Cuerpo que enviaremos al backend
    const body = {
      bio: document.getElementById('bio').value,
      instagram: document.getElementById('instagram').value,
      twitter: document.getElementById('twitter').value,
      foto: document.getElementById('foto').value   // si agregaste el input de foto en el HTML
    };

    try {
      const res = await fetch(`http://localhost:3000/api/artistas/${artistaId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (!data.error) {
        cargarPerfil(artistaId, token); // recargo datos para reflejar cambios

        //vuelvo al modo lectura del perfil despues de actualizar
        document.getElementById('formPerfil').style.display = 'none';
        document.getElementById('perfil-view').style.display = 'block';
      } else {
        document.getElementById('mensaje').textContent = data.body || 'No se pudo actualizar.';
      }
    } catch (error) {
      console.error("Error al actualizar perfil:", error);
      document.getElementById('mensaje').textContent = "Error al conectar con el servidor.";
    }
  });

  // ---- Música ----
  document.getElementById('formMusica').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      spotify: document.getElementById('spotify-music').value,
      youtube: document.getElementById('youtube').value
    };

    try {
      const res = await fetch(`http://localhost:3000/api/artistas/${artistaId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!data.error) {
        cargarPerfil(artistaId, token);
        document.getElementById('formMusica').style.display = 'none';
        document.getElementById('musica-view').style.display = 'block';
      } else {
        document.getElementById('mensaje').textContent = data.body || 'No se pudo actualizar música.';
      }
    } catch (err) {
      console.error('Error al actualizar música:', err);
    }
  });

  document.getElementById('btnEditarMusica').addEventListener('click', () => {
    document.getElementById('musica-view').style.display = 'none';
    document.getElementById('formMusica').style.display = 'block';
  });

  document.getElementById('btnCancelarMusica').addEventListener('click', () => {
    document.getElementById('formMusica').style.display = 'none';
    document.getElementById('musica-view').style.display = 'block';
  });

  // Botones de edición del perfil
  document.getElementById('btnEditar').addEventListener('click', () => {
    document.getElementById('perfil-view').style.display = 'none';
    document.getElementById('formPerfil').style.display = 'block';
  });

  document.getElementById('btnCancelar').addEventListener('click', () => {
    document.getElementById('formPerfil').style.display = 'none';
    document.getElementById('perfil-view').style.display = 'block';
  });


  // --- Presentaciones: abrir/cerrar formulario ---
  document.getElementById('btnAgregarShow').addEventListener('click', () => {
    document.getElementById('formShow').style.display = 'block';
  });

  document.getElementById('btnCancelarShow').addEventListener('click', () => {
    document.getElementById('formShow').style.display = 'none';
  });

  // --- Presentaciones: enviar formulario para crear show ---
  document.getElementById('formShow').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      titulo:      document.getElementById('show-titulo').value,
      modalidad:   document.getElementById('show-modalidad').value,
      fecha:       document.getElementById('show-fecha').value,
      lugar:       document.getElementById('show-lugar').value,
      descripcion: document.getElementById('show-descripcion').value,
      flyer:       document.getElementById('show-flyer').value,
      enlace:      document.getElementById('show-enlace').value,
      artist_id:   artistaId
    };

    try {
      const res = await fetch('http://localhost:3000/api/espectaculos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!data.error) {
        cargarPresentaciones(artistaId);
        document.getElementById('formShow').reset();
        document.getElementById('formShow').style.display = 'none';
      } else {
        document.getElementById('mensaje').textContent = data.body || 'Error al agregar presentación.';
      }
    } catch (err) {
      console.error('Error al crear show:', err);
    }
  });


}); // <== cierre único de DOMContentLoaded


//  Esta función pide al backend los datos del artista y los muestra en el HTML
async function cargarPerfil(artistaId, token) {
  try {
    // hacemos GET al endpoint del artista con autorizacion (bearer token)
    const res = await fetch(`http://localhost:3000/api/artistas/${artistaId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}` // Enviamos el token en la cabecera
      }
    });

    const data = await res.json();    // transformamos la respuesta a JSON

    // si el backend responde con error, mostramos mensaje en pantalla
    if (data.error || !data.body.length ) {
      document.getElementById('mensaje').textContent = "No se pudo cargar el perfil.";
      return;
    } 

    // extraer el primer objeto del array
    const artista = data.body[0];

    // Insertamos dinamicamente el nombre y el email del artista en el HTML
    document.getElementById('nombre').textContent    = artista.nombre;
    document.getElementById('bio').value             = artista.bio       || '';
    document.getElementById('instagram').value       = artista.instagram || '';
    document.getElementById('twitter').value         = artista.twitter   || '';
    if (artista.foto) {
      document.getElementById('foto').value = artista.foto;
      document.getElementById('fotoPerfil').src = artista.foto; // actualizar imagen grande
    }

    document.getElementById('view-bio').textContent       = artista.bio || '';
    document.getElementById('view-instagram').href        = artista.instagram || '#';
    document.getElementById('view-instagram').textContent = artista.instagram || '';
    document.getElementById('view-twitter').href          = artista.twitter || '#';
    document.getElementById('view-twitter').textContent   = artista.twitter || '';

    // --- Dentro de cargarPerfil, después de cargar artista ---
    document.getElementById('spotify-music').value = artista.spotify || '';
    document.getElementById('youtube').value      = artista.youtube || '';

    document.getElementById('view-spotify-music').href        = artista.spotify || '#';
    document.getElementById('view-spotify-music').textContent = artista.spotify || '';

    document.getElementById('view-youtube').href        = artista.youtube || '#';
    document.getElementById('view-youtube').textContent = artista.youtube || '';

  } catch (error) {
    // si falla la conexion al servidor
    console.error("Error al conectar con el servidor:", error);
    document.getElementById('mensaje').textContent = "Error al conectar con el servidor.";
  }
}


// Cargar presentaciones del artista logueado
async function cargarPresentaciones(artistaId) {
  try {
    const res = await fetch(`http://localhost:3000/api/espectaculos/por-artista/${artistaId}`);
    const data = await res.json();
    const lista = document.getElementById('presentaciones');
    lista.innerHTML = '';

    if (data.error || !Array.isArray(data.body)) {
      lista.innerHTML = '<li>No se pudieron cargar presentaciones.</li>';
      return;
    }

    data.body.forEach(show => {
      const li = document.createElement('li');
      li.classList.add('show-card'); // clase para darle estilo

      // info principal
      const info = document.createElement('div');
      info.innerHTML = `<strong>${show.titulo}</strong><br>
                        ${new Date(show.fecha).toLocaleDateString('es-AR')} – ${show.lugar}`;

      // Botón Editar
      const btnEdit = document.createElement('button');
      btnEdit.textContent = 'Editar';
      btnEdit.addEventListener('click', () => abrirModalEdicion(show));

      // Botón Eliminar (ya lo tenías)
      const btnDel = document.createElement('button');
      btnDel.textContent = 'Eliminar';
      btnDel.addEventListener('click', () => eliminarShow(show.id));

      li.append(info, btnEdit, btnDel);
      lista.appendChild(li);
    });

    } catch (error) {
      console.error("Error al cargar presentaciones:", error);
      document.getElementById('presentaciones').innerHTML = '<li>Error de conexión</li>';
    }
}

async function eliminarShow(id) {
  if (!confirm('¿Eliminar esta presentación?')) return;
  try {
    const res = await fetch(`http://localhost:3000/api/espectaculos/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.error) {
      cargarPresentaciones(artistaId);
    } else {
      alert('No se pudo eliminar.');
    }
  } catch (err) {
    console.error('Error al eliminar show:', err);
  }
}

function abrirModalEdicion(show) {
  // completar inputs con datos del show
  document.getElementById('edit-id').value = show.id;
  document.getElementById('edit-titulo').value = show.titulo;
  document.getElementById('edit-lugar').value = show.lugar;
  // fecha a formato YYYY-MM-DDTHH:MM
  const fechaLocal = new Date(show.fecha).toISOString().slice(0,16);
  document.getElementById('edit-fecha').value = fechaLocal;
  document.getElementById('edit-descripcion').value = show.descripcion || '';
  document.getElementById('modalEdicion').style.display = 'flex';
}

// cerrar modal
document.getElementById('cerrarModal').addEventListener('click', () => {
  document.getElementById('modalEdicion').style.display = 'none';
});

// submit de edición
document.getElementById('formEditarShow').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('edit-id').value;

   // ⏰ Ajustar el formato de fecha para MySQL
  const fechaInput = document.getElementById('edit-fecha').value; // 2025-09-20T21:30
  const fechaFormateada = fechaInput.replace('T', ' ') + ':00';   // 2025-09-20 21:30:00

  const body = {
    titulo: document.getElementById('edit-titulo').value,
    lugar: document.getElementById('edit-lugar').value,
    fecha: fechaFormateada,
    descripcion: document.getElementById('edit-descripcion').value
  };
  try {
    const res = await fetch(`http://localhost:3000/api/espectaculos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!data.error) {
      document.getElementById('modalEdicion').style.display = 'none';
      cargarPresentaciones(localStorage.getItem('artistaId')); // recarga lista
    } else {
      alert('No se pudo actualizar.');
    }
  } catch (err) {
    console.error('Error al editar show:', err);
  }
});



//scriptDashboard.js valida la sesión con localStorage, pide los datos al backend (API /api/artistas/:id) y actualiza el HTML dinámicamente.
//Si el usuario no está logueado → se lo manda a login.html.
//Se conecta con menu.js para manejar el menú lateral.
