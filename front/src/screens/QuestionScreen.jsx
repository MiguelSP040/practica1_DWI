import { useState } from 'react'
import Card from '../components/Card'
import CodeBlock from '../components/CodeBlock'
import OptionButton from '../components/OptionButton'
import ProgressBar from '../components/ProgressBar'
import LivesIndicator from '../components/LivesIndicator'
import ScoreDisplay from '../components/ScoreDisplay'
import './QuestionScreen.css'

export default function QuestionScreen({ 
  question, 
  questionNumber, 
  totalQuestions, 
  lives, 
  score, 
  onAnswer 
}) {
  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const handleSelectOption = (option) => {
    setSelectedOption(option)
    setShowResult(true)
    
    setTimeout(() => {
      onAnswer(option.isCorrect)
      setSelectedOption(null)
      setShowResult(false)
    }, 1500)
  }

  return (
    <div className="question-screen">
      <Card className="question-card">
        {/* Header con estadísticas */}
        <div className="question-header">
          <div className="question-level">
            <span className="level-badge">Nivel {questionNumber}</span>
            <span className="category-badge">{question.category}</span>
          </div>
          
          <div className="question-stats">
            <LivesIndicator lives={lives} />
            <ScoreDisplay score={score} />
          </div>
        </div>

        {/* Barra de progreso */}
        <ProgressBar current={questionNumber} total={totalQuestions} />

        {/* Pregunta */}
        <div className="question-content">
          <h2 className="question-title">{question.question}</h2>
          
          {/* Bloque de código */}
          {question.code && <CodeBlock code={question.code} />}
        </div>

        {/* Opciones */}
        <div className="question-options">
          {question.options.map((option) => (
            <OptionButton
              key={option.id}
              option={option}
              onSelect={handleSelectOption}
              disabled={showResult}
              showResult={showResult}
              isCorrect={option.isCorrect}
            />
          ))}
        </div>

        {/* Feedback visual */}
        {showResult && (
          <div className={`feedback ${selectedOption?.isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`}>
            {selectedOption?.isCorrect ? (
              <>
                <span className="feedback-icon">✓</span>
                <span className="feedback-text">¡Correcto! +10 puntos</span>
              </>
            ) : (
              <>
                <span className="feedback-icon">✗</span>
                <span className="feedback-text">Incorrecto. -1 vida</span>
              </>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
