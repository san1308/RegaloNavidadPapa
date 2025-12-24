# 🎄 Regalo de Navidad - Juego de Preguntas

## 📱 Cómo usar desde iPhone

### Opción 1: Abrir directamente (más fácil)
1. Abre el archivo `index.html` en cualquier navegador web desde tu iPhone
2. Comparte el archivo por AirDrop, correo o cualquier método
3. Ábrelo con Safari en el iPhone

### Opción 2: Usar un servidor local
1. Si tienes Python instalado en tu computadora:
   ```bash
   cd "c:\Users\adrian.sancheznegro\Documents\Mio"
   python -m http.server 8000
   ```
2. Desde tu iPhone conectado a la misma red WiFi, abre Safari y ve a:
   `http://[IP-DE-TU-PC]:8000`

### Opción 3: Subirlo a un servidor (recomendado)
Puedes subir estos archivos a:
- **GitHub Pages** (gratis)
- **Netlify** (gratis)
- **Vercel** (gratis)

## 🎨 Personalización

### Cambiar las preguntas
Edita el archivo `script.js` en la línea 8, modifica el array `preguntas`:

```javascript
const preguntas = [
    {
        pregunta: "Tu pregunta aquí",
        opciones: ["Opción 1", "Opción 2", "Opción 3", "Opción 4"],
        correcta: 0 // índice de la respuesta correcta (0, 1, 2, o 3)
    },
    // Añade más preguntas...
];
```

### Cambiar la imagen de regalo
En `script.js`, línea 36, cambia la URL de la imagen:

```javascript
const IMAGEN_REGALO = "URL_DE_TU_IMAGEN";
const MENSAJE_REGALO = "Tu mensaje personalizado";
```

**Opciones para la imagen:**
1. Usa una URL de internet (como la actual de Unsplash)
2. Coloca tu imagen en la carpeta y usa: `"./mi-imagen.jpg"`
3. Usa una imagen desde tu teléfono subiéndola a un servicio como Imgur

### Cambiar los colores
Edita `styles.css`, líneas 9 y 89 para cambiar el degradado de fondo:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 📋 Características

✅ Diseño responsivo (se adapta al tamaño de la pantalla)  
✅ Optimizado para iPhone y dispositivos móviles  
✅ Animaciones suaves  
✅ Sistema de registro con nombre y email  
✅ Barra de progreso  
✅ Feedback visual para respuestas correctas/incorrectas  
✅ Guarda los resultados en el navegador  
✅ Posibilidad de jugar múltiples veces  

## 🎁 Flujo del Juego

1. **Registro**: El usuario ingresa su nombre y email
2. **Preguntas**: Responde una serie de preguntas
3. **Resultado**: 
   - ✅ Si acierta todas → Ve la imagen de regalo
   - ❌ Si falla alguna → Puede intentarlo de nuevo

## 🔧 Archivos del Proyecto

- `index.html` - Estructura de la aplicación
- `styles.css` - Estilos y diseño responsivo
- `script.js` - Lógica del juego
- `README.md` - Este archivo de instrucciones

## 💡 Consejos

- Las preguntas deben ser personales y significativas para el destinatario
- La imagen de regalo puede ser una foto especial, un mensaje, un meme, etc.
- Puedes añadir tantas preguntas como quieras
- Es completamente funcional sin necesidad de servidor backend

## 🎅 ¡Feliz Navidad!


Mio/
├── index.html
├── script.js
├── styles.css
├── README.md
├── resultados.html
└── imagenes/
    ├── regalo1.jpg      (primera opción de regalo)
    ├── regalo2.jpg      (segunda opción de regalo)
    ├── listo.jpg        (imagen de "¿Estás listo?")
    └── derrota.jpg      (imagen por si se falla la pregunta)