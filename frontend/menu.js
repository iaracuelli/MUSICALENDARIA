// frontend/menu.js
(() => {                                  //funcion autoinvocada: aisla el codigo para que no "ensucie" el scope global
  // --- Menú lateral ---
  const abrirMenu   = document.getElementById('abrirMenu');       //Boton "☰" de la barra superior
  const cerrarMenu  = document.getElementById('cerrarMenu');      //Boton "X" dentro del menu lateral
  const menuLateral = document.getElementById('menuLateral');     //contenedor del menu lateral
  const overlay     = document.getElementById('overlay');         //fondo semitransparente detras del menu


  //funcion para abrir el menu lateral
  const abrirSide = () => {
    menuLateral?.classList.add('activo');   //muestra el menu
    overlay?.classList.add('activo');       //activa el fondo oscuro
  };

  //funcion para cerrar el menu lateral
  const cerrarSide = () => {
    menuLateral?.classList.remove('activo');      //oculta el menu lateral
    overlay?.classList.remove('activo');          //quita el fondo oscuro
  };

  //eventos para abrir y cerrar el menu
  abrirMenu?.addEventListener('click', abrirSide);        //al hacer click en ☰, abre el menu
  cerrarMenu?.addEventListener('click', cerrarSide);      //al hacer click en X cierra el menu  
  overlay?.addEventListener('click', () => {              // //al hacer click en el fondo oscuro, 
     cerrarSide();          //cierra el menu lateral
     cerrarDropdown();       //tambien cierra el menu desplegable de perfil
  }); 

  //si hago click en algun enlace dentro del menu, se cierra
  document.querySelectorAll('#menuLateral a').forEach(a => a.addEventListener('click', cerrarSide));

  // --- Dropdown perfil ---
  const miniPerfil = document.getElementById('miniPerfil');     //icono redondo del perfil
  const menuPerfil = document.getElementById('menuPerfil');     // menu desplegable (cerrar sesion)

  //alterna la visibilidad del menu desplegable
  const toggleDropdown = (e) => {
    e.stopPropagation();              //evita que el click se propague al documento
    menuPerfil?.classList.toggle('activo');       //activa - desactiva el dropdown
  };

  //cierra el menu desplegable
  const cerrarDropdown = () => menuPerfil?.classList.remove('activo');

  //evento: click en la mini foto --> abre - cierra el menu de perfil
  miniPerfil?.addEventListener('click', toggleDropdown);

  // si hago click fuera del menu desplegable --> se cierra
  document.addEventListener('click', (e) => {
    if (!menuPerfil || !miniPerfil) return;         //seguridad si no existen elementos
    const clickDentro = menuPerfil.contains(e.target) || miniPerfil.contains(e.target);
    if (!clickDentro) cerrarDropdown();       //si no cliqueo dentro, lo cierro
  });

  // si presiono la tecla ESC ---> cierro ambos
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
       cerrarSide();          //cierra menu lateral
       cerrarDropdown();      //cierra menu desplegable
      }
  });

})();     //se ejecuta inmediatamente



//Este archivo controla dos menús distintos:
  //Menú lateral (abre con ☰, cierra con X, overlay o al hacer click en un link).
  //Dropdown del perfil (abre/cierra con click en la foto, se cierra al clickear afuera o con ESC).

//Se usa classList.add/remove/toggle('activo') → el CSS decide cómo mostrar u ocultar cada menú.

//La función está envuelta en IIFE (función autoinvocada) → mantiene el código encapsulado.