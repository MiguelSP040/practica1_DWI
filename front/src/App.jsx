import { useState, useEffect } from 'react'
import HomeScreen from './screens/HomeScreen'
import QuestionScreen from './screens/QuestionScreen'
import VictoryScreen from './screens/VictoryScreen'
import DefeatScreen from './screens/DefeatScreen'
import LoadingScreen from './screens/LoadingScreen'
import { questionsService } from './services/questionsService'
import { scoresService } from './services/scoresService'
import './App.css'

function App() {
  const [gameState, setGameState] = useState({
    screen: 'loading', // 'loading', 'home', 'question', 'victory', 'defeat'
    currentQuestionIndex: 0,
    lives: 3,
    score: 0,
    answeredQuestions: []
  })

  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadQuestions()
  }, [])

  const loadQuestions = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await questionsService.getAll()
      setQuestions(data)
      setGameState(prev => ({ ...prev, screen: 'home' }))
    } catch (error) {
      console.error('Error al cargar preguntas:', error)
      setError('No se pudieron cargar las preguntas. Verifica que el backend esté corriendo.')
    } finally {
      setLoading(false)
    }
  }

  const saveScore = async (scoreData) => {
    try {
      await scoresService.saveScore(scoreData)
    } catch (error) {
      console.error('Error al guardar puntuación:', error)
    }
  }

  const resetGame = () => {
    setGameState({
      screen: 'home',
      currentQuestionIndex: 0,
      lives: 3,
      score: 0,
      answeredQuestions: []
    })
  }

  const startGame = () => {
    setGameState({
      ...gameState,
      screen: 'question',
      currentQuestionIndex: 0,
      lives: 3,
      score: 0,
      answeredQuestions: []
    })
  }

  const handleAnswer = (isCorrect) => {
    const newState = { ...gameState }
    
    if (isCorrect) {
      newState.score += 10
    } else {
      newState.lives -= 1
    }

    newState.answeredQuestions.push({
      questionId: questions[gameState.currentQuestionIndex].id,
      isCorrect
    })

    // Verificar si perdió
    if (newState.lives === 0) {
      newState.screen = 'defeat'
      setGameState(newState)
      
      saveScore({
        player_name: 'Jugador',
        score: newState.score,
        lives_remaining: 0,
        questions_answered: newState.answeredQuestions.length
      })
      return
    }

    // Verificar si ganó
    if (gameState.currentQuestionIndex === questions.length - 1) {
      newState.screen = 'victory'
      setGameState(newState)
      
      saveScore({
        player_name: 'Jugador',
        score: newState.score,
        lives_remaining: newState.lives,
        questions_answered: newState.answeredQuestions.length
      })
      return
    }

    // Siguiente pregunta
    newState.currentQuestionIndex += 1
    setGameState(newState)
  }

  if (loading) {
    return (
      <div className="app">
        <LoadingScreen />
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-screen">
          <div className="error-card">
            <h1>❌ Error</h1>
            <p>{error}</p>
            <button onClick={loadQuestions}>Reintentar</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      {gameState.screen === 'home' && (
        <HomeScreen 
          onStartGame={startGame}
          totalQuestions={questions.length}
        />
      )}
      
      {gameState.screen === 'question' && questions.length > 0 && (
        <QuestionScreen
          question={questions[gameState.currentQuestionIndex]}
          questionNumber={gameState.currentQuestionIndex + 1}
          totalQuestions={questions.length}
          lives={gameState.lives}
          score={gameState.score}
          onAnswer={handleAnswer}
        />
      )}
      
      {gameState.screen === 'victory' && (
        <VictoryScreen
          score={gameState.score}
          onPlayAgain={startGame}
          onExit={resetGame}
        />
      )}
      
      {gameState.screen === 'defeat' && (
        <DefeatScreen
          score={gameState.score}
          onTryAgain={startGame}
        />
      )}
    </div>
  )
}

export default App
