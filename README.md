# 🎮 Código Congelado - Monorepo Fullstack

<div align="center">

![Código Congelado](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)

**Plataforma educativa gamificada para aprender programación básica**

[Demo](#) · [Documentación](#) · [Reportar Bug](#)

</div>

---

## 📋 Descripción del Proyecto

**Código Congelado** es una aplicación web fullstack que gamifica el aprendizaje de conceptos básicos de programación mediante preguntas interactivas. Los estudiantes responden preguntas de código JavaScript para avanzar de nivel, acumulando puntos y gestionando vidas.

### 🎯 Objetivo

Proporcionar una herramienta educativa interactiva para estudiantes de primer cuatrimestre que están aprendiendo programación, combinando teoría con práctica de forma divertida y motivadora.

### ✨ Características Principales

- ✅ **Sistema de Preguntas Interactivas** - 4 categorías de programación básica
- ✅ **Gamificación** - Sistema de vidas (3), puntos (+10 por acierto) y niveles
- ✅ **Feedback Visual Inmediato** - Animaciones y colores para correcto/incorrecto
- ✅ **Responsive Design** - Mobile-first, funciona en todos los dispositivos
- ✅ **Leaderboard** - Ranking de mejores puntuaciones
- ✅ **API REST** - Backend escalable con Node.js y Express
- ✅ **Base de Datos** - Supabase (PostgreSQL) para persistencia de datos

---

## 🏗️ Arquitectura del Proyecto

Este es un **monorepo** que contiene tanto el frontend como el backend en una sola estructura:

```
codigo-congelado/
├── front/              # Frontend React + Vite
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/   # API calls
│   │   └── data/
│   ├── docs/           # Documentación UX/UI
│   └── package.json
│
├── back/               # Backend Node.js + Express
│   ├── src/
│   │   ├── config/     # Supabase config
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── db/         # Schema y seeds
│   └── package.json
│
└── README.md           # Este archivo
```

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite 5
- **Estilos:** CSS3 (Variables, Flexbox, Grid, Animations)
- **Tipografía:** Inter (Google Fonts)
- **HTTP Client:** Fetch API / Axios

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Base de Datos:** Supabase (PostgreSQL)
- **ORM:** Supabase JS Client
- **CORS:** Habilitado para frontend

### DevOps
- **Control de Versiones:** Git
- **Gestión de Paquetes:** npm
- **Variables de Entorno:** dotenv

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- Cuenta en **Supabase** (gratuita)
- **Git**

### Paso 1: Clonar el Repositorio

```bash
git clone <url-del-repo>
cd practica_1
```

### Paso 2: Configurar Backend

#### 2.1 Instalar Dependencias del Backend

```bash
cd back
npm install
```

#### 2.2 Configurar Supabase

1. Ve a [Supabase](https://supabase.com) y crea un nuevo proyecto
2. Copia la URL del proyecto y la clave Anon Key
3. Crea el archivo `.env`:

```bash
cp .env.example .env
```

4. Edita `.env` con tus credenciales:

```env
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu-anon-key-aqui
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

#### 2.3 Crear Tablas en Supabase

1. Abre el **SQL Editor** en tu proyecto de Supabase
2. Copia el contenido de `back/src/db/schema.sql`
3. Pégalo en el editor y ejecuta

#### 2.4 Poblar Base de Datos (Seed)

```bash
npm run seed
```

Esto insertará 4 preguntas de ejemplo.

#### 2.5 Iniciar el Backend

```bash
npm run dev
```

El backend estará corriendo en `http://localhost:3000`

### Paso 3: Configurar Frontend

#### 3.1 Instalar Dependencias del Frontend

Abre una nueva terminal:

```bash
cd front
npm install
```

#### 3.2 Configurar Variables de Entorno (Frontend)

Crea `.env` en la carpeta `front`:

```env
VITE_API_URL=http://localhost:3000/api
```

#### 3.3 Iniciar el Frontend

```bash
npm run dev
```

El frontend estará corriendo en `http://localhost:5173`

---

## 🎮 Cómo Usar la Aplicación

### Flujo del Juego

1. **Pantalla de Inicio**
   - Muestra información del juego
   - Click en "Iniciar Juego"

2. **Pantalla de Preguntas**
   - Lee la pregunta y el código
   - Selecciona una de las 4 opciones (A, B, C, D)
   - Recibe feedback inmediato (verde = correcto, rojo = incorrecto)
   - Progresa automáticamente a la siguiente pregunta

3. **Pantalla de Resultado**
   - **Victoria:** Completas todas las preguntas con vidas restantes
   - **Derrota:** Pierdes las 3 vidas

4. **Opciones Post-Juego**
   - Jugar de nuevo
   - Ver leaderboard
   - Salir

### Mecánicas del Juego

| Mecánica | Valor |
|----------|-------|
| Vidas iniciales | 3 ❤️ |
| Puntos por acierto | +10 ⭐ |
| Penalización por error | -1 vida |
| Total de preguntas | 4 (Variables, Condicionales, Ciclos, Funciones) |
| Condición de victoria | Responder todas correctamente |
| Condición de derrota | Quedarse sin vidas |

---

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Preguntas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/questions` | Obtener todas las preguntas |
| GET | `/questions/:id` | Obtener pregunta por ID |
| POST | `/questions` | Crear nueva pregunta |
| PUT | `/questions/:id` | Actualizar pregunta |
| DELETE | `/questions/:id` | Eliminar pregunta |

### Puntuaciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/scores` | Obtener últimas 100 puntuaciones |
| GET | `/scores/leaderboard` | Top 10 mejores puntuaciones |
| POST | `/scores` | Guardar nueva puntuación |

**Ejemplo de Request:**

```bash
# Obtener preguntas
curl http://localhost:3000/api/questions

# Guardar puntuación
curl -X POST http://localhost:3000/api/scores \
  -H "Content-Type: application/json" \
  -d '{
    "player_name": "Juan",
    "score": 40,
    "lives_remaining": 3,
    "questions_answered": 4
  }'
```

---

## 🧪 Scripts Disponibles

### Frontend (`front/`)

```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Compila para producción
npm run preview  # Previsualiza el build
```

### Backend (`back/`)

```bash
npm run dev      # Inicia servidor con hot-reload
npm start        # Inicia servidor en producción
npm run seed     # Pobla la base de datos
```

---

## 📁 Estructura de Base de Datos

### Tabla: `questions`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary Key |
| category | VARCHAR(50) | Categoría (Variables, Condicionales, etc.) |
| level | INTEGER | Nivel de dificultad (1-4) |
| question | TEXT | Texto de la pregunta |
| code | TEXT | Código a evaluar |
| options | JSONB | Array de opciones con respuestas |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de actualización |

### Tabla: `scores`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary Key |
| player_name | VARCHAR(100) | Nombre del jugador |
| score | INTEGER | Puntuación obtenida |
| lives_remaining | INTEGER | Vidas restantes al finalizar |
| questions_answered | INTEGER | Preguntas respondidas |
| created_at | TIMESTAMP | Fecha de creación |

---

## 🎨 Sistema de Diseño

### Paleta de Colores

**Primarios:**
- `#1E293B` - Azul oscuro (textos)
- `#3B82F6` - Azul brillante (acción principal)
- `#06B6D4` - Cyan (acentos)

**Estados:**
- `#22C55E` - Verde (correcto)
- `#EF4444` - Rojo (incorrecto)
- `#F59E0B` - Amarillo (advertencia)

### Tipografía

- **Familia:** Inter (Google Fonts)
- **Pesos:** 400, 500, 600, 700, 800
- **Código:** Courier New (monospace)

### Componentes Reutilizables

- Button (4 variantes, 3 tamaños)
- Card
- CodeBlock
- ProgressBar
- LivesIndicator
- ScoreDisplay
- OptionButton

📚 **Documentación completa:** Ver `front/docs/`

---

## 🚢 Despliegue en Producción

### Frontend (Vercel)

```bash
cd front
vercel
```

### Backend (Railway / Render)

1. Conecta tu repositorio
2. Configura las variables de entorno
3. Deploy automático

### Base de Datos

Supabase está listo para producción por defecto. Solo ajusta las políticas de RLS según tus necesidades.

---

## 🐛 Troubleshooting

### Error: "Cannot connect to backend"
- Verifica que el backend esté corriendo en `localhost:3000`
- Revisa que `VITE_API_URL` en `front/.env` sea correcta
- Verifica CORS en `back/src/index.js`

### Error: "Supabase credentials missing"
- Asegúrate de tener `.env` en `back/` con las credenciales correctas
- Verifica que `SUPABASE_URL` y `SUPABASE_ANON_KEY` estén definidos

### Error: "Table doesn't exist"
- Ejecuta el script `schema.sql` en Supabase SQL Editor
- Verifica que las tablas se crearon correctamente

### Frontend no carga las preguntas
- Verifica que el backend esté corriendo
- Ejecuta `npm run seed` en el backend para poblar datos
- Revisa la consola del navegador (F12) para errores

---

## 📚 Documentación Adicional

| Documento | Ubicación | Descripción |
|-----------|-----------|-------------|
| README Frontend | `front/README.md` | Setup y features del frontend |
| README Backend | `back/README.md` | API docs y configuración |
| Sistema de Diseño | `front/docs/DESIGN_SYSTEM.md` | Colores, tipografía, componentes |
| Guía de Mockups | `front/docs/MOCKUPS_GUIDE.md` | Wireframes y diseño visual |
| Guía de Implementación | `front/docs/IMPLEMENTATION_GUIDE.md` | Desarrollo avanzado |

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Roadmap

### v1.0 (Actual)
- [x] Frontend completo con React
- [x] Backend con API REST
- [x] Integración con Supabase
- [x] 4 preguntas de ejemplo
- [x] Sistema de puntuación

### v1.1 (Futuro)
- [ ] Banco de 20+ preguntas
- [ ] Sistema de usuarios con auth
- [ ] Persistencia de progreso
- [ ] Sonidos y efectos

### v2.0 (Futuro)
- [ ] Modo multijugador
- [ ] Estadísticas avanzadas
- [ ] Logros y badges
- [ ] Internacionalización (ES/EN)

---

## 👥 Autores

- **Equipo de Desarrollo** - UTEZ DWI

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

---

## 🙏 Agradecimientos

- Estudiantes de UTEZ por el feedback
- Comunidad de React y Node.js
- Supabase por la excelente plataforma
- [Shields.io](https://shields.io) por los badges

---

<div align="center">

**¡Diviértete aprendiendo programación! 🚀**

[⬆ Volver arriba](#-código-congelado---monorepo-fullstack)

</div>
