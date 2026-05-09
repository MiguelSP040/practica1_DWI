import Card from '../components/Card'
import Button from '../components/Button'
import './VictoryScreen.css'

export default function VictoryScreen({ score, onPlayAgain, onExit }) {
  return (
    <div className="victory-screen">
      <Card className="victory-card">
        <div className="victory-animation">
          <div className="trophy">🏆</div>
          <div className="confetti">
            <span className="confetti-piece">🎉</span>
            <span className="confetti-piece">✨</span>
            <span className="confetti-piece">⭐</span>
            <span className="confetti-piece">🎊</span>
          </div>
        </div>
        
        <h1 className="victory-title">¡Felicidades!</h1>
        
        <p className="victory-message">
          Has completado Código Congelado
        </p>
        
        <div className="victory-score-container">
          <div className="victory-score-label">Puntuación Final</div>
          <div className="victory-score-value">{score}</div>
          <div className="victory-score-stars">
            <span className="star">⭐</span>
            <span className="star">⭐</span>
            <span className="star">⭐</span>
          </div>
        </div>
        
        <div className="victory-achievements">
          <div className="achievement">
            <span className="achievement-icon">✓</span>
            <span className="achievement-text">Todas las preguntas correctas</span>
          </div>
          <div className="achievement">
            <span className="achievement-icon">💪</span>
            <span className="achievement-text">Dominio de programación básica</span>
          </div>
          <div className="achievement">
            <span className="achievement-icon">🎯</span>
            <span className="achievement-text">Nivel completado</span>
          </div>
        </div>
        
        <div className="victory-actions">
          <Button 
            variant="primary" 
            size="large" 
            fullWidth 
            onClick={onPlayAgain}
          >
            Jugar de Nuevo
          </Button>
          
          <Button 
            variant="secondary" 
            size="medium" 
            fullWidth 
            onClick={onExit}
          >
            Salir
          </Button>
        </div>
        
        <div className="victory-footer">
          <p className="victory-footer-text">
            ¡Excelente trabajo! Sigue practicando para mejorar tus habilidades.
          </p>
        </div>
      </Card>
    </div>
  )
}
