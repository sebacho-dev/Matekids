
// ==========================================
// PROYECTO MATEKIDS
// SISTEMA DE JUEGOS MATEMATICOS
// ==========================================


// ==========================================
// 1. PREGUNTAS DE LOS CINCO JUEGOS
// ==========================================

const preguntas = {

    // JUEGO 1: SUMAS

    "juego-sumas": [

        {
            operacion: "8 + 5 = ?",
            opciones: [10, 12, 13, 15],
            correcta: 13
        },

        {
            operacion: "12 + 6 = ?",
            opciones: [16, 18, 20, 22],
            correcta: 18
        },

        {
            operacion: "15 + 9 = ?",
            opciones: [22, 23, 24, 25],
            correcta: 24
        },

        {
            operacion: "20 + 15 = ?",
            opciones: [30, 32, 35, 40],
            correcta: 35
        },

        {
            operacion: "25 + 17 = ?",
            opciones: [40, 41, 42, 45],
            correcta: 42
        }

    ],


    // JUEGO 2: RESTAS

    "juego-restas": [

        {
            operacion: "15 - 7 = ?",
            opciones: [6, 7, 8, 9],
            correcta: 8
        },

        {
            operacion: "20 - 8 = ?",
            opciones: [10, 11, 12, 13],
            correcta: 12
        },

        {
            operacion: "30 - 15 = ?",
            opciones: [10, 15, 20, 25],
            correcta: 15
        },

        {
            operacion: "45 - 20 = ?",
            opciones: [20, 25, 30, 35],
            correcta: 25
        },

        {
            operacion: "60 - 27 = ?",
            opciones: [30, 32, 33, 35],
            correcta: 33
        }

    ],


    // JUEGO 3: MULTIPLICACIONES

    "juego-multiplicaciones": [

        {
            operacion: "6 × 4 = ?",
            opciones: [20, 22, 24, 26],
            correcta: 24
        },

        {
            operacion: "7 × 5 = ?",
            opciones: [30, 35, 40, 45],
            correcta: 35
        },

        {
            operacion: "8 × 6 = ?",
            opciones: [42, 46, 48, 50],
            correcta: 48
        },

        {
            operacion: "9 × 7 = ?",
            opciones: [56, 63, 72, 81],
            correcta: 63
        },

        {
            operacion: "12 × 4 = ?",
            opciones: [36, 42, 48, 52],
            correcta: 48
        }

    ],


    // JUEGO 4: DIVISIONES

    "juego-divisiones": [

        {
            operacion: "20 ÷ 4 = ?",
            opciones: [4, 5, 6, 8],
            correcta: 5
        },

        {
            operacion: "36 ÷ 6 = ?",
            opciones: [4, 5, 6, 7],
            correcta: 6
        },

        {
            operacion: "48 ÷ 8 = ?",
            opciones: [5, 6, 7, 8],
            correcta: 6
        },

        {
            operacion: "72 ÷ 9 = ?",
            opciones: [6, 7, 8, 9],
            correcta: 8
        },

        {
            operacion: "100 ÷ 10 = ?",
            opciones: [5, 8, 10, 12],
            correcta: 10
        }

    ],


    // JUEGO 5: RETO MATEMATICO

    "juego-reto": [

        {
            operacion: "10 + 5 × 2 = ?",
            opciones: [20, 25, 30, 35],
            correcta: 20
        },

        {
            operacion: "30 - 4 × 5 = ?",
            opciones: [10, 15, 20, 25],
            correcta: 10
        },

        {
            operacion: "6 × 3 + 2 = ?",
            opciones: [18, 20, 22, 24],
            correcta: 20
        },

        {
            operacion: "40 ÷ 5 + 7 = ?",
            opciones: [12, 13, 15, 17],
            correcta: 15
        },

        {
            operacion: "50 - 6 × 5 = ?",
            opciones: [10, 15, 20, 25],
            correcta: 20
        }

    ]

};


// ==========================================
// 2. VARIABLES GENERALES
// ==========================================

let totalEstrellas = 0;

let retosCompletados = 0;

let juegosCompletados = new Set();

let estadoJuegos = {};

let juegoActual = null;


// ==========================================
// 3. BUSCAR ELEMENTOS HTML
// ==========================================

const botonesJugar = document.querySelectorAll("[data-juego]");

const seccionesJuegos = document.querySelectorAll(".juego");

const contadorTotal = document.getElementById("total-estrellas");

const contadorNivel = document.getElementById("nivel-jugador");

const contadorRetos = document.getElementById("retos-completados");


// ==========================================
// 4. ACTUALIZAR EL PROGRESO
// ==========================================

function actualizarProgreso() {

    contadorTotal.textContent = totalEstrellas;

    contadorNivel.textContent = Math.floor(totalEstrellas / 5) + 1;

    contadorRetos.textContent = retosCompletados;

}


// ==========================================
// 5. ABRIR UN JUEGO
// ==========================================

botonesJugar.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const idJuego = boton.dataset.juego;

        juegoActual = idJuego;

        // OCULTAR LOS DEMAS JUEGOS

        seccionesJuegos.forEach(function(juego) {

            juego.hidden = true;

        });

        // MOSTRAR EL JUEGO SELECCIONADO

        const seccion = document.getElementById(idJuego);

        seccion.hidden = false;

        // CREAR EL ESTADO DEL JUEGO SI NO EXISTE

        if (!estadoJuegos[idJuego]) {

            estadoJuegos[idJuego] = {
                preguntaActual: 0,
                estrellas: 0,
                respondida: false,
                terminado: false
            };

        }

        // MOSTRAR LA PREGUNTA

        mostrarPregunta(idJuego);

        seccion.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ==========================================
// 6. MOSTRAR UNA PREGUNTA
// ==========================================

function mostrarPregunta(idJuego) {

    const seccion = document.getElementById(idJuego);

    const estado = estadoJuegos[idJuego];

    const listaPreguntas = preguntas[idJuego];

    const pregunta = listaPreguntas[estado.preguntaActual];

    const numeroPregunta = seccion.querySelector(".pregunta-numero");

    const operacion = seccion.querySelector(".pregunta-operacion");

    const respuestas = seccion.querySelector(".respuestas");

    const mensaje = seccion.querySelector(".mensaje-juego");

    const estrellas = seccion.querySelector(".estrellas-juego");

    const botonSiguiente = seccion.querySelector(".siguiente-pregunta");

    const botonRepetir = seccion.querySelector(".repetir-juego");


    // COMPROBAR SI EL JUEGO TERMINO

    if (estado.terminado) {

        numeroPregunta.textContent = "¡Juego terminado!";

        operacion.textContent = "🏆 ¡Excelente trabajo!";

        respuestas.innerHTML = "";

        mensaje.textContent =
            "Conseguiste " + estado.estrellas + " de 5 estrellas. ⭐";

        botonSiguiente.hidden = true;

        botonRepetir.hidden = false;

        return;

    }


    // ACTUALIZAR INFORMACION

    numeroPregunta.textContent =
        "Pregunta " + (estado.preguntaActual + 1) + " de 5";

    operacion.textContent = pregunta.operacion;

    estrellas.textContent = estado.estrellas;

    mensaje.textContent = "¡Selecciona tu respuesta!";

    mensaje.className = "mensaje-juego";

    botonSiguiente.hidden = true;

    botonRepetir.hidden = true;

    estado.respondida = false;


    // LIMPIAR RESPUESTAS ANTERIORES

    respuestas.innerHTML = "";


    // CREAR LOS BOTONES DE RESPUESTA

    pregunta.opciones.forEach(function(opcion) {

        const boton = document.createElement("button");

        boton.type = "button";

        boton.textContent = opcion;

        boton.addEventListener("click", function() {

            comprobarRespuesta(
                idJuego,
                opcion,
                boton
            );

        });

        respuestas.appendChild(boton);

    });

}


// ==========================================
// 7. COMPROBAR LA RESPUESTA
// ==========================================

function comprobarRespuesta(idJuego, respuesta, botonSeleccionado) {

    const estado = estadoJuegos[idJuego];

    const pregunta = preguntas[idJuego][estado.preguntaActual];

    const seccion = document.getElementById(idJuego);

    const mensaje = seccion.querySelector(".mensaje-juego");

    const botones = seccion.querySelectorAll(".respuestas button");

    const botonSiguiente = seccion.querySelector(".siguiente-pregunta");


    // EVITAR RESPONDER DOS VECES

    if (estado.respondida) {
        return;
    }


    // COMPROBAR SI LA RESPUESTA ES CORRECTA

    if (respuesta === pregunta.correcta) {

        // SUMAR UNA ESTRELLA

        estado.estrellas++;

        totalEstrellas++;

        estado.respondida = true;

        mensaje.textContent = "¡Excelente! Ganaste una estrella ⭐";

        mensaje.className = "mensaje-juego mensaje-correcto";

        botonSeleccionado.style.backgroundColor = "#28A879";

        // ACTUALIZAR CONTADORES

        seccion.querySelector(".estrellas-juego").textContent =
            estado.estrellas;

        actualizarProgreso();

        // DESACTIVAR RESPUESTAS

        botones.forEach(function(boton) {

            boton.disabled = true;

        });

        // MOSTRAR SIGUIENTE PREGUNTA

        botonSiguiente.hidden = false;

        if (estado.preguntaActual === 4) {

            botonSiguiente.textContent = "Ver resultados";

        }

    } else {

        // RESPUESTA INCORRECTA

        mensaje.textContent = "¡Ups! Inténtalo de nuevo. 💪";

        mensaje.className = "mensaje-juego mensaje-error";

        botonSeleccionado.disabled = true;

    }

}


// ==========================================
// 8. PASAR A LA SIGUIENTE PREGUNTA
// ==========================================

seccionesJuegos.forEach(function(seccion) {

    const botonSiguiente = seccion.querySelector(".siguiente-pregunta");

    botonSiguiente.addEventListener("click", function() {

        const idJuego = seccion.id;

        const estado = estadoJuegos[idJuego];

        estado.preguntaActual++;

        // COMPROBAR SI TERMINARON LAS CINCO PREGUNTAS

        if (estado.preguntaActual >= 5) {

            estado.terminado = true;

            // CONTAR EL JUEGO COMO COMPLETADO UNA SOLA VEZ

            if (!juegosCompletados.has(idJuego)) {

                juegosCompletados.add(idJuego);

                retosCompletados++;

                actualizarProgreso();

            }

        }

        mostrarPregunta(idJuego);

    });

});


// ==========================================
// 9. VOLVER AL MENU
// ==========================================

seccionesJuegos.forEach(function(seccion) {

    const botonVolver = seccion.querySelector(".volver-menu");

    botonVolver.addEventListener("click", function() {

        seccion.hidden = true;

        juegoActual = null;

        document.getElementById("juegos").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ==========================================
// 10. JUGAR DE NUEVO
// ==========================================

seccionesJuegos.forEach(function(seccion) {

    const botonRepetir = seccion.querySelector(".repetir-juego");

    botonRepetir.addEventListener("click", function() {

        const idJuego = seccion.id;

        // REINICIAR EL JUEGO

        estadoJuegos[idJuego] = {

            preguntaActual: 0,

            estrellas: 0,

            respondida: false,

            terminado: false

        };

        // VOLVER A LA PRIMERA PREGUNTA

        mostrarPregunta(idJuego);

    });

});


// ==========================================
// 11. INICIAR PROGRESO
// ==========================================

actualizarProgreso();
