document.addEventListener('DOMContentLoaded', async () => {
  // Tomar el id del querystring, ej: perfil-artista.html?id=3
  const params = new URLSearchParams(window.location.search);
  const artistaId = params.get('id');

  if (!artistaId) {
    document.body.innerHTML = "<p>Artista no especificado</p>";
    return;
  }

  try {
    // Obtener datos del artista
    const res = await fetch(`http://localhost:3000/api/artistas/${artistaId}`);
    const data = await res.json();
    if (data.error || !data.body.length) throw new Error("No se encontró el artista");
    const artista = data.body[0];

    document.getElementById('nombre').textContent    = artista.nombre;
    document.getElementById('bio').textContent       = artista.bio || '';
    document.getElementById('instagram').href        = artista.instagram || '#';
    document.getElementById('twitter').href          = artista.twitter   || '#';
    document.getElementById('spotify').href          = artista.spotify   || '#';
    document.getElementById('youtube').href          = artista.youtube   || '#';
    if (artista.foto) document.getElementById('fotoPerfil').src = artista.foto;

    // Obtener presentaciones del artista
    const resShows = await fetch(`http://localhost:3000/api/espectaculos/por-artista/${artistaId}`);
    const showsData = await resShows.json();
    const lista = document.getElementById('presentaciones');
    if (!showsData.error && Array.isArray(showsData.body)) {
      showsData.body.forEach(show => {
        const li = document.createElement('li');
        li.textContent = `${show.titulo} – ${new Date(show.fecha).toLocaleDateString('es-AR')} – ${show.lugar}`;
        lista.appendChild(li);
      });
    }
  } catch (err) {
    console.error(err);
    document.body.innerHTML = "<p>Error cargando el perfil del artista.</p>";
  }
});
