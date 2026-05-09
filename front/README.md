# 🎮 Código Congelado

Minijuego educativo web para estudiantes de primer cuatrimestre que están aprendiendo programación básica.

## 📋 Descripción

"Código Congelado" es una aplicación interactiva donde los estudiantes responden preguntas de programación para avanzar de nivel. El juego evalúa conocimientos en:

- ✅ Variables
- ✅ Condicionales
- ✅ Ciclos
- ✅ Funciones

## 🎯 Objetivo del Proyecto

Este proyecto incluye **prototipos de diseño UX/UI de alta fidelidad** implementados en React, listos para servir como base para el desarrollo frontend completo.

## 🎨 Sistema de Diseño

### Paleta de Colores

**Primarios:**
- `#1E293B` - Azul oscuro
- `#3B82F6` - Azul brillante
- `#06B6D4` - Cyan

**Secundarios:**
- `#F1F5F9` - Gris claro
- `#FFFFFF` - Blanco

**Estados:**
- `#22C55E` - Correcto (Verde)
- `#EF4444` - Incorrecto (Rojo)
- `#F59E0B` - Advertencia (Amarillo)

### Tipografía

- **Familia:** Inter (sans-serif moderna)
- **Pesos:** 400, 500, 600, 700, 800
- **Fuente de código:** Courier New (monoespaciada)

### Componentes Reutilizables

1. **Button** - Botones con variantes (primary, secondary, success, danger) y tamaños
2. **Card** - Contenedor principal para las pantallas
3. **CodeBlock** - Bloque de código con sintaxis estilo IDE
4. **ProgressBar** - Barra de progreso del juego
5. **LivesIndicator** - Indicador visual de vidas (corazones)
6. **ScoreDisplay** - Visualización de puntuación
7. **OptionButton** - Botón de opción de respuesta con feedback visual

## 📱 Pantallas

### 1. HomeScreen (Pantalla de Inicio)
- Logo y título del juego
- Descripción breve
- Features principales
- Temas del juego
- Botón "Iniciar Juego"

### 2. QuestionScreen (Pantalla de Pregunta)
- Indicador de nivel y categoría
- Vidas y puntuación
- Barra de progreso
- Pregunta con bloque de código
- 4 opciones de respuesta
- Feedback visual inmediato

### 3. VictoryScreen (Pantalla de Victoria)
- Animación de trofeo
- Puntuación final
- Logros obtenidos
- Botones "Jugar de nuevo" y "Salir"

### 4. DefeatScreen (Pantalla de Derrota)
- Mensaje motivacional
- Puntuación obtenida
- Consejos para mejorar
- Botón "Intentar nuevamente"

## 🎮 Mecánicas del Juego

- **Vidas iniciales:** 3 ❤️
- **Puntos por respuesta correcta:** +10 ⭐
- **Penalización por error:** -1 vida
- **Victoria:** Responder todas las preguntas
- **Derrota:** Quedarse sin vidas

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 16+
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

### Ver el Proyecto

Una vez iniciado el servidor de desarrollo, abre tu navegador en:
```
http://localhost:5173
```

## 📂 Estructura del Proyecto

```
codigo-congelado/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── CodeBlock.jsx
│   │   ├── LivesIndicator.jsx
│   │   ├── OptionButton.jsx
│   │   ├── ProgressBar.jsx
│   │   └── ScoreDisplay.jsx
│   ├── screens/             # Pantallas principales
│   │   ├── HomeScreen.jsx
│   │   ├── QuestionScreen.jsx
│   │   ├── VictoryScreen.jsx
│   │   └── DefeatScreen.jsx
│   ├── data/
│   │   └── questions.js     # Banco de preguntas
│   ├── App.jsx              # Componente principal
│   ├── App.css
│   ├── main.jsx
│   └── index.css            # Estilos globales
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Características de Diseño

### Responsive Design
- ✅ Mobile-first approach
- ✅ Breakpoints optimizados para móvil y desktop
- ✅ Componentes adaptables

### Animaciones
- ✅ Fade in al cargar pantallas
- ✅ Slide up para elementos
- ✅ Pulse para elementos destacados
- ✅ Shake para respuestas incorrectas
- ✅ Transiciones suaves

### Accesibilidad
- ✅ Alto contraste
- ✅ Tipografía legible
- ✅ Botones grandes y accesibles
- ✅ Feedback visual claro

## 🔧 Tecnologías Utilizadas

- **React 18** - Librería UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos (CSS Variables, Flexbox, Grid, Animations)
- **Google Fonts** - Tipografía Inter

## 📝 Personalización

### Agregar Nuevas Preguntas

Edita el archivo `src/data/questions.js`:

```javascript
{
  id: 5,
  category: 'Arrays',
  level: 5,
  question: '¿Cuál es la longitud del array?',
  code: `let numbers = [1, 2, 3, 4, 5];
console.log(numbers.length);`,
  options: [
    { id: 'a', text: '4', isCorrect: false },
    { id: 'b', text: '5', isCorrect: true },
    { id: 'c', text: '6', isCorrect: false },
    { id: 'd', text: 'undefined', isCorrect: false }
  ]
}
```

### Modificar Colores

Edita las variables CSS en `src/index.css`:

```css
:root {
  --color-primary-blue: #3B82F6;
  --color-primary-cyan: #06B6D4;
  /* ... más colores */
}
```

## 🎯 Casos de Uso

1. **Educación:** Material de apoyo para cursos de programación básica
2. **Autoevaluación:** Estudiantes pueden practicar conceptos
3. **Gamificación:** Hacer el aprendizaje más entretenido
4. **Portfolio:** Demostración de habilidades UX/UI y React

## 👨‍💻 Próximos Pasos (Extensiones Posibles)

- [ ] Sistema de niveles de dificultad
- [ ] Banco de preguntas más extenso
- [ ] Sistema de ranking/leaderboard
- [ ] Modo multijugador
- [ ] Integración con backend
- [ ] Persistencia de progreso
- [ ] Más categorías de programación
- [ ] Sonidos y efectos
- [ ] Tema oscuro/claro
- [ ] Internacionalización (i18n)

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo.

## 👤 Autor

Diseñado como prototipo UX/UI para estudiantes de programación.

---

**¡Diviértete aprendiendo programación! 🚀**
