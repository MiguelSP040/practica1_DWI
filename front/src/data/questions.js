export const questions = [
  {
    id: 1,
    category: 'Variables',
    level: 1,
    question: '¿Qué imprime este código?',
    code: `let x = 5;
let y = 3;
console.log(x + y);`,
    options: [
      { id: 'a', text: '8', isCorrect: true },
      { id: 'b', text: '53', isCorrect: false },
      { id: 'c', text: 'x + y', isCorrect: false },
      { id: 'd', text: 'Error', isCorrect: false }
    ]
  },
  {
    id: 2,
    category: 'Condicionales',
    level: 2,
    question: '¿Cuál es el resultado de ejecutar este código?',
    code: `let edad = 18;
if (edad >= 18) {
  console.log("Mayor de edad");
} else {
  console.log("Menor de edad");
}`,
    options: [
      { id: 'a', text: 'Mayor de edad', isCorrect: true },
      { id: 'b', text: 'Menor de edad', isCorrect: false },
      { id: 'c', text: 'Error', isCorrect: false },
      { id: 'd', text: 'No imprime nada', isCorrect: false }
    ]
  },
  {
    id: 3,
    category: 'Ciclos',
    level: 3,
    question: '¿Cuántas veces se ejecuta el console.log?',
    code: `for (let i = 0; i < 5; i++) {
  console.log(i);
}`,
    options: [
      { id: 'a', text: '4 veces', isCorrect: false },
      { id: 'b', text: '5 veces', isCorrect: true },
      { id: 'c', text: '6 veces', isCorrect: false },
      { id: 'd', text: 'Infinitas veces', isCorrect: false }
    ]
  },
  {
    id: 4,
    category: 'Funciones',
    level: 4,
    question: '¿Qué retorna esta función?',
    code: `function sumar(a, b) {
  return a + b;
}
console.log(sumar(10, 5));`,
    options: [
      { id: 'a', text: '10', isCorrect: false },
      { id: 'b', text: '5', isCorrect: false },
      { id: 'c', text: '15', isCorrect: true },
      { id: 'd', text: 'undefined', isCorrect: false }
    ]
  }
]
