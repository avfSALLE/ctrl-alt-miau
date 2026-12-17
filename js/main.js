/* ----------------------------------------------------------
   Ctrl+Alt+Miau - JavaScript
   El mismo archivo sirve para las páginas en catalán y en
   castellano: los ids son iguales y los textos se eligen
   según el idioma de la página (atributo lang del html).
   ---------------------------------------------------------- */

// Idioma de la página: "ca" o "es"
const idioma = document.documentElement.lang;

// Textos que escribe el JS en cada idioma
const textos = {
    ca: {
        modoClaro: "Mode clar",
        modoOscuro: "Mode fosc",
        mostrando: "Mostrant",
        gato: "gat",
        gatos: "gats",
        cargando: "Carregant",
        fotoApi: "Foto d'un gat a l'atzar",
        errorApi: "Ho sentim, però el teu mixet és en un altre castell. Torna-ho a provar.",
        lunes: "Els dilluns som tancats. Tria un altre dia.",
        pasado: "Aquesta data ja ha passat. Tria'n una a partir d'avui.",
        horaSemana: "De dimarts a dijous pots reservar de 16:00 a 21:00.",
        horaViernes: "Els divendres pots reservar de 16:00 a 23:00.",
        horaSabado: "Els dissabtes pots reservar de 10:00 a 13:00 i de 17:00 a 23:00.",
        horaDomingo: "Els diumenges pots reservar de 10:00 a 13:00.",
        reservaOk: "Assoliment desbloquejat: reserva enviada! T'enviarem la confirmació a "
    },
    es: {
        modoClaro: "Modo claro",
        modoOscuro: "Modo oscuro",
        mostrando: "Mostrando",
        gato: "gato",
        gatos: "gatos",
        cargando: "Cargando",
        fotoApi: "Foto de un gato al azar",
        errorApi: "Lo sentimos, pero tu gatito está en otro castillo. Vuelve a intentarlo.",
        lunes: "Los lunes está cerrado. Elige otro día.",
        pasado: "Esta fecha ya ha pasado. Elige una a partir de hoy.",
        horaSemana: "De martes a jueves puedes reservar de 16:00 a 21:00.",
        horaViernes: "Los viernes puedes reservar de 16:00 a 23:00.",
        horaSabado: "Los sábados puedes reservar de 10:00 a 13:00 y de 17:00 a 23:00.",
        horaDomingo: "Los domingos puedes reservar de 10:00 a 13:00.",
        reservaOk: "Logro desbloqueado: ¡reserva enviada! Te enviaremos la confirmación a "
    }
};

const t = textos[idioma];


/* ----------------------------------------------------------
   1. Menú del móvil: se abre y se cierra con el botón "Menú"
   ---------------------------------------------------------- */
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
    menu.classList.toggle("abierto");
});


/* ----------------------------------------------------------
   2. Modo claro / modo oscuro
   La elección se guarda en el navegador (localStorage) para
   que no se pierda al cambiar de página.
   ---------------------------------------------------------- */
const btnModo = document.getElementById("btn-modo");

// Pone el texto del botón según el modo activo
function actualizarBotonModo() {
    if (document.body.classList.contains("modo-claro")) {
        btnModo.textContent = t.modoOscuro;
    } else {
        btnModo.textContent = t.modoClaro;
    }
}

// Al cargar la página, recupera el modo guardado
if (localStorage.getItem("modo") === "claro") {
    document.body.classList.add("modo-claro");
}
actualizarBotonModo();

btnModo.addEventListener("click", function () {
    document.body.classList.toggle("modo-claro");

    if (document.body.classList.contains("modo-claro")) {
        localStorage.setItem("modo", "claro");
    } else {
        localStorage.setItem("modo", "oscuro");
    }
    actualizarBotonModo();
});


/* ----------------------------------------------------------
   3. Teclas de la BIOS
   F10 para reservar, ESC para salir y las flechas izquierda y
   derecha para cambiar de pestaña del menú.
   Usa los enlaces de la página, así va bien en los dos idiomas.
   ---------------------------------------------------------- */
const teclasPie = document.querySelectorAll(".pie-teclas a");
const pestanas = document.querySelectorAll("#menu a");

// Posición de la página actual dentro del menú
let pestanaActual = 0;
pestanas.forEach(function (pestana, posicion) {
    if (pestana.classList.contains("activa")) {
        pestanaActual = posicion;
    }
});

document.addEventListener("keydown", function (evento) {
    // Si se está escribiendo en el formulario o en el buscador,
    // las flechas tienen que mover el cursor del texto
    const etiqueta = evento.target.tagName;
    const escribiendo = etiqueta === "INPUT" || etiqueta === "SELECT" || etiqueta === "TEXTAREA";

    if (evento.key === "ArrowRight" && !escribiendo) {
        // Siguiente pestaña (después de la última vuelve a la primera)
        let siguiente = pestanaActual + 1;
        if (siguiente === pestanas.length) {
            siguiente = 0;
        }
        window.location.href = pestanas[siguiente].href;
    } else if (evento.key === "ArrowLeft" && !escribiendo) {
        // Pestaña anterior (antes de la primera va a la última)
        let anterior = pestanaActual - 1;
        if (anterior < 0) {
            anterior = pestanas.length - 1;
        }
        window.location.href = pestanas[anterior].href;
    } else if (evento.key === "F10") {
        evento.preventDefault();   // F10 abre el menú del navegador en algunos sistemas
        window.location.href = teclasPie[0].href;
    } else if (evento.key === "Escape") {
        window.location.href = teclasPie[1].href;
    }
});


/* ----------------------------------------------------------
   4. Paneles plegables (tarifas: el equipo y la carta)
   Cada botón abre y cierra el bloque que tiene justo debajo.
   ---------------------------------------------------------- */
const botonesPlegables = document.querySelectorAll(".btn-plegable");

botonesPlegables.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const panel = boton.nextElementSibling;
        panel.classList.toggle("abierto");

        // Cambia la flecha del botón
        if (panel.classList.contains("abierto")) {
            boton.textContent = boton.textContent.replace("▼", "▲");
        } else {
            boton.textContent = boton.textContent.replace("▲", "▼");
        }
    });
});


/* ----------------------------------------------------------
   5. Filtro de gatos: buscador por nombre + botones de zona
   ---------------------------------------------------------- */
const buscador = document.getElementById("buscador");

if (buscador) {
    const botonesZona = document.querySelectorAll(".btn-zona");
    const tarjetas = document.querySelectorAll(".targeta-gat");
    const contador = document.getElementById("comptador");
    const sinResultados = document.getElementById("sense-resultats");
    let zonaElegida = "tots";

    // Muestra solo las tarjetas que cumplen el nombre y la zona
    function filtrarGatos() {
        const texto = buscador.value.toLowerCase().trim();
        let visibles = 0;

        tarjetas.forEach(function (tarjeta) {
            const nombre = tarjeta.querySelector("h3").textContent.toLowerCase();
            const zona = tarjeta.dataset.zona;

            const coincideNombre = nombre.includes(texto);
            const coincideZona = zonaElegida === "tots" || zona === zonaElegida;

            if (coincideNombre && coincideZona) {
                tarjeta.hidden = false;
                visibles++;
            } else {
                tarjeta.hidden = true;
            }
        });

        // Contador y aviso de "sin resultados"
        if (visibles === 1) {
            contador.textContent = t.mostrando + " 1 " + t.gato;
        } else {
            contador.textContent = t.mostrando + " " + visibles + " " + t.gatos;
        }
        sinResultados.hidden = visibles > 0;
    }

    // Filtra mientras se escribe
    buscador.addEventListener("input", filtrarGatos);

    // Botones de zona: marca el botón pulsado y filtra
    botonesZona.forEach(function (boton) {
        boton.addEventListener("click", function () {
            botonesZona.forEach(function (otro) {
                otro.classList.remove("activa");
            });
            boton.classList.add("activa");
            zonaElegida = boton.dataset.zona;
            filtrarGatos();
        });
    });
}


/* ----------------------------------------------------------
   6. Gato al azar con la API de TheCatAPI (portada)
   ---------------------------------------------------------- */
const fotoApi = document.getElementById("foto-api");

if (fotoApi) {
    const estadoApi = document.getElementById("estat-api");
    const btnApi = document.getElementById("btn-api");

    async function cargarGato() {
        // Mensaje de carga con el cursor que parpadea
        estadoApi.textContent = t.cargando;
        estadoApi.classList.add("carregant");
        estadoApi.classList.remove("error");
        btnApi.disabled = true;

        try {
            const respuesta = await fetch("https://api.thecatapi.com/v1/images/search");

            if (!respuesta.ok) {
                throw new Error("Error " + respuesta.status);
            }

            const datos = await respuesta.json();
            fotoApi.src = datos[0].url;
            fotoApi.alt = t.fotoApi;
            estadoApi.textContent = "";
        } catch (error) {
            console.log(error);
            estadoApi.textContent = t.errorApi;
            estadoApi.classList.add("error");
        } finally {
            estadoApi.classList.remove("carregant");
            btnApi.disabled = false;
        }
    }

    cargarGato();
    btnApi.addEventListener("click", cargarGato);
}


/* ----------------------------------------------------------
   7. Formulario de reserva
   El navegador ya comprueba los campos obligatorios, el correo
   y la longitud del nombre. Aquí se comprueban el día y la hora:
   se puede reservar hasta una hora antes de cerrar.
   ---------------------------------------------------------- */
const formulario = document.getElementById("form-reserva");

if (formulario) {
    const mensaje = document.getElementById("missatge-form");

    function mostrarMensaje(texto, correcto) {
        mensaje.textContent = texto;
        mensaje.hidden = false;
        if (correcto) {
            mensaje.classList.add("ok");
        } else {
            mensaje.classList.remove("ok");
        }
    }

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();   // no se envía de verdad: no hay servidor

        const fecha = document.getElementById("data").value;
        const hora = document.getElementById("hora").value;
        const correo = document.getElementById("correu").value;

        // Día de la semana: 0 = domingo, 1 = lunes ... 6 = sábado
        const dia = new Date(fecha + "T00:00").getDay();

        // Fecha de hoy a las 00:00 para comparar solo el día
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        if (new Date(fecha + "T00:00") < hoy) {
            mostrarMensaje(t.pasado, false);
        } else if (dia === 1) {
            mostrarMensaje(t.lunes, false);
        } else if (dia >= 2 && dia <= 4 && (hora < "16:00" || hora > "21:00")) {
            mostrarMensaje(t.horaSemana, false);
        } else if (dia === 5 && (hora < "16:00" || hora > "23:00")) {
            mostrarMensaje(t.horaViernes, false);
        } else if (dia === 6 && (hora < "10:00" || hora > "23:00" || (hora > "13:00" && hora < "17:00"))) {
            mostrarMensaje(t.horaSabado, false);
        } else if (dia === 0 && (hora < "10:00" || hora > "13:00")) {
            mostrarMensaje(t.horaDomingo, false);
        } else {
            formulario.reset();   // primero se vacía y después sale el mensaje
            mostrarMensaje(t.reservaOk + correo + ".", true);
        }
    });

    // Al borrar el formulario también se esconde el mensaje
    formulario.addEventListener("reset", function () {
        mensaje.hidden = true;
    });
}
