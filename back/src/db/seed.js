import { supabase } from '../config/supabase.js'

const questions = [
  {
    category: 'Variables',
    level: 1,
    question: '¿Qué imprime este código?',
    code: `let x = 5;\nlet y = 3;\nconsole.log(x + y);`,
    options: [
      { id: 'a', text: '8', isCorrect: true },
      { id: 'b', text: '53', isCorrect: false },
      { id: 'c', text: 'x + y', isCorrect: false },
      { id: 'd', text: 'Error', isCorrect: false }
    ]
  },
  {
    category: 'Condicionales',
    level: 2,
    question: '¿Cuál es el resultado de ejecutar este código?',
    code: `let edad = 18;\nif (edad >= 18) {\n  console.log("Mayor de edad");\n} else {\n  console.log("Menor de edad");\n}`,
    options: [
      { id: 'a', text: 'Mayor de edad', isCorrect: true },
      { id: 'b', text: 'Menor de edad', isCorrect: false },
      { id: 'c', text: 'Error', isCorrect: false },
      { id: 'd', text: 'No imprime nada', isCorrect: false }
    ]
  },
  {
    category: 'Ciclos',
    level: 3,
    question: '¿Cuántas veces se ejecuta el console.log?',
    code: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}`,
    options: [
      { id: 'a', text: '4 veces', isCorrect: false },
      { id: 'b', text: '5 veces', isCorrect: true },
      { id: 'c', text: '6 veces', isCorrect: false },
      { id: 'd', text: 'Infinitas veces', isCorrect: false }
    ]
  },
  {
    category: 'Funciones',
    level: 4,
    question: '¿Qué retorna esta función?',
    code: `function sumar(a, b) {\n  return a + b;\n}\nconsole.log(sumar(10, 5));`,
    options: [
      { id: 'a', text: '10', isCorrect: false },
      { id: 'b', text: '5', isCorrect: false },
      { id: 'c', text: '15', isCorrect: true },
      { id: 'd', text: 'undefined', isCorrect: false }
    ]
  }
]

async function seed() {
  try {
    console.log('🌱 Iniciando seed de la base de datos...')

    console.log('📝 Insertando preguntas...')
    const { data, error } = await supabase
      .from('questions')
      .insert(questions)
      .select()

    if (error) {
      throw error
    }

    console.log(`✅ ${data.length} preguntas insertadas correctamente`)
    console.log('🎉 Seed completado exitosamente!')
  } catch (error) {
    console.error('❌ Error al ejecutar seed:', error.message)
    process.exit(1)
  }
}

seed()
