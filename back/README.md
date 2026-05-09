# Backend - Código Congelado API

API REST para el juego educativo "Código Congelado" construida con Node.js, Express y Supabase.

## 🚀 Stack Tecnológico

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Base de Datos:** Supabase (PostgreSQL)
- **ORM:** Supabase JS Client

## 📋 Requisitos Previos

- Node.js 18 o superior
- Cuenta en Supabase
- npm o yarn

## 🔧 Configuración

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de Supabase:

```env
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu-anon-key-aqui
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Configurar Base de Datos en Supabase

1. Ve a tu proyecto en [Supabase](https://supabase.com)
2. Abre el **SQL Editor**
3. Copia y pega el contenido de `src/db/schema.sql`
4. Ejecuta el script

### 4. Poblar Base de Datos (Seed)

```bash
npm run seed
```

## 🏃 Ejecutar el Servidor

### Modo Desarrollo (con hot-reload)

```bash
npm run dev
```

### Modo Producción

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📡 Endpoints de la API

### Preguntas

#### GET /api/questions
Obtiene todas las preguntas ordenadas por nivel.

**Response:**
```json
[
  {
    "id": "uuid",
    "category": "Variables",
    "level": 1,
    "question": "¿Qué imprime este código?",
    "code": "let x = 5;\nlet y = 3;\nconsole.log(x + y);",
    "options": [
      { "id": "a", "text": "8", "isCorrect": true },
      { "id": "b", "text": "53", "isCorrect": false },
      { "id": "c", "text": "x + y", "isCorrect": false },
      { "id": "d", "text": "Error", "isCorrect": false }
    ],
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
]
```

#### GET /api/questions/:id
Obtiene una pregunta específica por ID.

#### POST /api/questions
Crea una nueva pregunta.

**Body:**
```json
{
  "category": "Variables",
  "level": 1,
  "question": "¿Qué imprime este código?",
  "code": "let x = 5;\nconsole.log(x);",
  "options": [
    { "id": "a", "text": "5", "isCorrect": true },
    { "id": "b", "text": "x", "isCorrect": false }
  ]
}
```

#### PUT /api/questions/:id
Actualiza una pregunta existente.

#### DELETE /api/questions/:id
Elimina una pregunta.

---

### Puntuaciones

#### GET /api/scores
Obtiene las últimas 100 puntuaciones.

**Response:**
```json
[
  {
    "id": "uuid",
    "player_name": "Juan",
    "score": 40,
    "lives_remaining": 3,
    "questions_answered": 4,
    "created_at": "2024-01-01T00:00:00Z"
  }
]
```

#### GET /api/scores/leaderboard
Obtiene el top 10 de mejores puntuaciones.

#### POST /api/scores
Guarda una nueva puntuación.

**Body:**
```json
{
  "player_name": "Juan",
  "score": 40,
  "lives_remaining": 3,
  "questions_answered": 4
}
```

## 📁 Estructura del Proyecto

```
back/
├── src/
│   ├── config/
│   │   └── supabase.js          # Configuración de Supabase
│   ├── controllers/
│   │   ├── questions.controller.js
│   │   └── scores.controller.js
│   ├── routes/
│   │   ├── questions.routes.js
│   │   └── scores.routes.js
│   ├── db/
│   │   ├── schema.sql           # Schema de base de datos
│   │   └── seed.js              # Script para poblar datos
│   └── index.js                 # Punto de entrada
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🔒 Seguridad

- CORS configurado para permitir solo el frontend
- Variables de entorno para credenciales
- Row Level Security (RLS) habilitado en Supabase
- Validación de datos en endpoints

## 🧪 Testing

Para probar los endpoints puedes usar:

### Curl

```bash
# Obtener todas las preguntas
curl http://localhost:3000/api/questions

# Crear una puntuación
curl -X POST http://localhost:3000/api/scores \
  -H "Content-Type: application/json" \
  -d '{"player_name":"Test","score":30,"lives_remaining":2,"questions_answered":3}'
```

### Thunder Client / Postman

Importa la colección de endpoints o crea requests manualmente.

## 🐛 Troubleshooting

### Error: Supabase credentials missing
- Verifica que `.env` esté configurado correctamente
- Asegúrate de que `SUPABASE_URL` y `SUPABASE_ANON_KEY` estén definidos

### Error: Table doesn't exist
- Ejecuta el script `schema.sql` en el SQL Editor de Supabase

### Error: CORS
- Verifica que `FRONTEND_URL` en `.env` coincida con la URL del frontend

## 📚 Recursos

- [Express.js Documentation](https://expressjs.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)

---

**Desarrollado para el proyecto Código Congelado**
