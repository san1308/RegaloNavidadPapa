// Variables globales
let nombreUsuario = '';
let preguntaActualIndex = 0;
let respuestasCorrectas = 0;
let imagenSeleccionada = null;

// Cumpleaños válidos: Yolanda, Adrian, Ivan
const FECHAS_VALIDAS = ['16/04/1973', '13/08/2002', '29/07/2005'];

// Array de preguntas - PERSONALIZA ESTAS PREGUNTAS
const preguntas = [
    {
        pregunta: "¿Cuál fué tu primer coche?",
        opciones: ["306", "205", "206", "Picasso"],
        correcta: 1
    },
    {
        pregunta: "¿Donde tenías que buscar tu coche?",
        opciones: ["Elche", "Alicante", "Madrid", "Siguenza"],
        correcta: 3
    },
    {
        pregunta: "¿En qué ciudad naciste?",
        opciones: ["Madrid", "Murcia", "Valencia", "Barcelona"],
        correcta: 0 
    },
    {
        pregunta: "¿Cuál es tu comida favorita?",
        opciones: ["Paella", "Cocido", "Ensaladilla Rusa", "Tortilla de patatas"],
        correcta: 2
    },
    {
        pregunta: "¿Cual fue el ultimo viaje que hicimos todos juntos?",
        opciones: ["Francia", "Lanzarote", "Argentina", "Tailandia"],
        correcta: 1
    },
    {
        pregunta: "¿Donde fue el primer viaje que hiciste con mama?",
        opciones: ["Asturias", "Lanzarote", "Mallorca", "Cordoba"],
        correcta: 2 
    },
    {
        pregunta: "¿Cuál es tu color favorito?",
        opciones: ["Verde", "Azul", "Rojo", "Amarillo"],
        correcta: 0
    },
    
];


// Solo un regalo
const regalo = {
    imagen: "imagenes/regalo.jpg",
    // El regalo es un libro de ken follet, el circulo de los dias, esta en kindle y le debe de haber llegado al correo
    mensaje: "🎁 ¡Feliz Navidad, Papá! 🎄\n\nTu regalo es el nuevo libro de Ken Follett, 'El círculo de los días'.\n\nLo tienes disponible en tu Kindle, revisa tu correo para disfrutarlo cuando quieras.\n\n¡Esperemos que te encante esta nueva aventura literaria! 📚❤️"
};

const MENSAJE_REGALO = "¡Este es tu regalo especial de Navidad! 🎁✨";

// Gestión de pantallas
function mostrarPantalla(pantallaId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(pantallaId).classList.add('active');
}

// Registro
document.getElementById('registro-form').addEventListener('submit', (e) => {
    e.preventDefault();
    nombreUsuario = document.getElementById('nombre').value.trim();
    const fecha1 = document.getElementById('fecha1').value.trim();
    const fecha2 = document.getElementById('fecha2').value.trim();
    const fecha3 = document.getElementById('fecha3').value.trim();
    
    // Validar que el nombre sea Papa
    if (nombreUsuario.toLowerCase() !== 'joaquin' && nombreUsuario.toLowerCase() !== 'papa') {
        alert('❌ El nombre debe ser Papa o joaquin para continuar.');
        return;
    }
    // Validar que los cumpleaños sean correctos (en cualquier orden)
    const fechasIngresadas = [fecha1, fecha2, fecha3];
    const todasValidas = FECHAS_VALIDAS.every(f => fechasIngresadas.includes(f));
    if (!todasValidas) {
        alert('❌ Uno o más cumpleaños no son correctos. Recuerda los cumpleaños de Yolanda, Adrian e Ivan.');
        return;
    }
    
    // Si todo es correcto, continuar
    document.getElementById('nombre-usuario').textContent = nombreUsuario;
    document.getElementById('total-preguntas').textContent = preguntas.length;
    mostrarPantalla('preguntas-screen');
    cargarPregunta();
});

// Cargar pregunta actual
function cargarPregunta() {
    if (preguntaActualIndex >= preguntas.length) {
        mostrarResultado();
        return;
    }

    const pregunta = preguntas[preguntaActualIndex];
    
    // Actualizar interfaz
    document.getElementById('pregunta-actual').textContent = preguntaActualIndex + 1;
    document.getElementById('pregunta-texto').textContent = pregunta.pregunta;
    
    // Crear opciones
    const opcionesContainer = document.getElementById('opciones-container');
    opcionesContainer.innerHTML = '';
    
    pregunta.opciones.forEach((opcion, index) => {
        const button = document.createElement('button');
        button.className = 'opcion';
        button.textContent = opcion;
        button.onclick = () => verificarRespuesta(index);
        opcionesContainer.appendChild(button);
    });
    
    // Actualizar barra de progreso
    const progreso = ((preguntaActualIndex) / preguntas.length) * 100;
    document.getElementById('barra-progreso').style.width = progreso + '%';
}

// Verificar respuesta
function verificarRespuesta(indiceSeleccionado) {
    const pregunta = preguntas[preguntaActualIndex];
    const opciones = document.querySelectorAll('.opcion');
    
    // Deshabilitar todas las opciones
    opciones.forEach(opcion => opcion.disabled = true);
    
    if (indiceSeleccionado === pregunta.correcta) {
        // Respuesta correcta
        opciones[indiceSeleccionado].classList.add('correcta');
        respuestasCorrectas++;
        
        setTimeout(() => {
            preguntaActualIndex++;
            cargarPregunta();
        }, 1000);
    } else {
        // Respuesta incorrecta
        opciones[indiceSeleccionado].classList.add('incorrecta');
        opciones[pregunta.correcta].classList.add('correcta');
        
        setTimeout(() => {
            mostrarResultado();
        }, 1500);
    }
}

// Mostrar resultado final
function mostrarResultado() {
    // Actualizar barra de progreso al 100%
    document.getElementById('barra-progreso').style.width = '100%';
    
    if (respuestasCorrectas === preguntas.length) {
        // Victoria - mostrar pantalla de "listos"
        mostrarPantalla('listos-screen');
    } else {
        // Derrota
        mostrarPantalla('derrota-screen');
        guardarResultado(false, null);
    }
}

// Mostrar el regalo directamente
function mostrarRegalo() {
    document.getElementById('imagen-regalo').src = regalo.imagen;
    document.getElementById('mensaje-regalo').textContent = regalo.mensaje;
    guardarResultado(true, null);
    mostrarPantalla('regalo-screen');
}

// Guardar resultado (opcional)
function guardarResultado(gano, imagenSeleccionada = null) {
    const resultado = {
        nombre: nombreUsuario,
        fecha: new Date().toISOString(),
        gano: gano,
        respuestasCorrectas: respuestasCorrectas,
        totalPreguntas: preguntas.length,
        imagenElegida: imagenSeleccionada
    };
    
    // Guardar en localStorage
    let resultados = JSON.parse(localStorage.getItem('resultados') || '[]');
    resultados.push(resultado);
    localStorage.setItem('resultados', JSON.stringify(resultados));
    
    // Mostrar en consola para verificar
    console.log('Resultado guardado:', resultado);
}

// Reiniciar juego
function reiniciar() {
    preguntaActualIndex = 0;
    respuestasCorrectas = 0;
    document.getElementById('barra-progreso').style.width = '0%';
    cargarPregunta();
    mostrarPantalla('preguntas-screen');
}

// Inicialización
window.addEventListener('load', () => {
    mostrarPantalla('registro-screen');
});
