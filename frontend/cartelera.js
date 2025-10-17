// Seleccionamos el template del HTML
const template = document.querySelector("#musical-card");
const lista = document.querySelector(".musical-list"); 

let todosLosShows = [];     //guarda todos los espectaculos cargados

// CARGAR CARTELERA desde backend
async function cargarCartelera() {
  try {
    const res = await fetch("http://localhost:3000/api/espectaculos");    //GET backend
    const shows = await res.json();

    console.log("Respuesta del backend:", shows);

    todosLosShows = shows.body || [];

    lista.innerHTML = "";           //limpio lo anterior

    shows.body.forEach(crearTarjeta);           //creo una card por espectaculo
  } catch (error) {
    console.error("Error al cargar la cartelera:", error);
    lista.innerHTML = "<p>Error al cargar los espectáculos.</p>";
  }

}

// Construye una tarjeta a partir del objeto 'show'
function crearTarjeta(show) {
  const clone = template.content.cloneNode(true);     //clona el template

  //completa los datos dinamicos
  clone.querySelector(".titulo").textContent = show.titulo;
  clone.querySelector(".modalidad").textContent = show.modalidad;

  // Fecha en formato local
  const fecha = new Date(show.fecha).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  clone.querySelector(".fecha").textContent = fecha;

  clone.querySelector(".lugar").textContent = show.lugar;
  clone.querySelector(".descripcion").textContent =
    show.descripcion || "Sin descripción disponible";

  //imagen (flyer o placeholder)
  const img = clone.querySelector("img");
  img.src = show.flyer
    ? show.flyer
    : "https://via.placeholder.com/400x200?text=Sin+imagen";
  img.alt = `Flyer del espectáculo ${show.titulo}`;

  // Guardar modalidad como atributo
  clone.querySelector(".card").setAttribute("data-modalidad", show.modalidad.toLowerCase());

  // Listener del botón "Ver más" abre modal con detalle
  const btn = clone.querySelector(".btn-vermas");
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarDetalle(show);
  });

  lista.appendChild(clone);
}

//  MODAL 
const modal = document.getElementById("detalleModal");
const cerrarModalBtn = document.getElementById("cerrarModal");

function mostrarDetalle(evento) {
  document.getElementById("modalTitulo").textContent = evento.titulo;
  document.getElementById("modalFecha").textContent = new Date(evento.fecha).toLocaleString("es-AR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false 
});
  document.getElementById("modalLugar").textContent = evento.lugar;
  document.getElementById("modalDescripcion").textContent = evento.descripcion || "Sin descripción";
  document.getElementById("modalCategoria").textContent = evento.modalidad;
  document.getElementById("modalEntrada").href = evento.enlace || "#";

  const nombreArtista = evento.artista_nombre || "—";
  document.getElementById('modalArtista').textContent = nombreArtista;

  // Si no hay artista, podés desactivar el enlace:
  if (evento.artist_id) {
    document.getElementById('modalArtista').href =
      `perfil-artista.html?id=${evento.artist_id}`;
  } else {
    document.getElementById('modalArtista').removeAttribute('href');
  }

  modal.style.display = "flex"; 
}

// Cerrar modal boton X o click afuera 
cerrarModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});


// FUNCIÓN DE BÚSQUEDA
function normalizar(texto) {
  return texto
    ? texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    : "";
}

function filtrarShows() {
  const termino = normalizar(document.getElementById("input-busqueda").value.trim());

  if (termino === "") {
    lista.innerHTML = "";
    todosLosShows.forEach(crearTarjeta);
    return;
  }

  const filtrados = todosLosShows.filter(show =>
    normalizar(show.titulo).includes(termino) ||
    normalizar(show.lugar).includes(termino) ||
    normalizar(show.descripcion).includes(termino)
  );

  lista.innerHTML = "";
  if (filtrados.length > 0) {
    filtrados.forEach(crearTarjeta);
  } else {
    lista.innerHTML = "<p>No se encontraron resultados.</p>";
  }
}



document.getElementById("btn-buscar").addEventListener("click", filtrarShows);
document.getElementById("input-busqueda").addEventListener("input", filtrarShows);


document.getElementById("input-busqueda").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    filtrarShows();
  }
});


window.filtrarShows = filtrarShows;     //Esto evita errores si el botón intenta llamarla antes de cargar el DOM


// INICIO
document.addEventListener("DOMContentLoaded", cargarCartelera);



//cartelera.html arma la estructura (barra, menú, template de tarjetas y modal).
//cartelera.js al cargar la página → pide espectáculos al backend (/api/espectaculos).
//Cada show se transforma en una card con título, fecha, lugar, flyer.
//Si se toca "Ver más", se abre un modal con info detallada.
//Los estilos los maneja Bootstrap + tu style.css.