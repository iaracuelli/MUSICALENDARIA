// REGISTRO DE ARTISTA
document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();                                 //evita que el formulario recargue la pagina

    //tomamos los valores ingresados
    const nombre = document.getElementById('nombre').value;
    const usuario = document.getElementById('usuario').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    //enviamos datos al backend en JSON
    const res = await fetch('http://localhost:3000/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, usuario, email, password })      //indicamos que es JSON
    });
    
    //convertimos respuesta a JSON
    const data = await res.json();
    //mostramos mensaje
    if (data.error) {
        //si hay error:
        document.getElementById('registerMessage').textContent = data.body || "Hubo un error al registrar.";
    } else {
        //si se registro bien:
        document.getElementById('registerMessage').textContent = data.body || "Registrado correctamente.";
    }
});

// LOGIN DEL ARTISTA
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();                                 //evita recarga

    //tomamos datos ingresados
    const usuario = document.getElementById('loginUsuario').value;
    const password = document.getElementById('loginPassword').value;

    try {
        // llamamos al backend para autentificar
        const res = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, password }) // acepta usuario o email
        });

        const data = await res.json();

        if (data.error) {
            // Si backend devuelve error, muestra:
            document.getElementById('loginMessage').textContent = "Credenciales incorrectas";
        } else {
            // Guardamos token e ID en localStorage
            localStorage.setItem('token', data.body.token);
            localStorage.setItem('artistaId', data.body.id);

            // Mostrar mensaje de éxito
            document.getElementById('loginMessage').textContent = "Sesión iniciada, redirigiendo...";

            // Redirigir al dashboard
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);
        }
    } catch (error) {
        //mensaje error al loguearse
        console.error("Error en login:", error);
        document.getElementById('loginMessage').textContent = "Error en la conexión al servidor.";
    }
});



//login.html → muestra formulario → script.js escucha submit → hace fetch POST /api/auth/login.

//register.html → muestra formulario → script.js escucha submit → hace fetch POST /api/auth/registro.

//script.js → conecta frontend ↔ backend (/api/auth/...).

//Si login es correcto, guarda token + artistaId en localStorage → usados en scriptDashboard.js para cargar perfil.