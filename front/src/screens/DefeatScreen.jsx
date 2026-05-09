import Card from '../components/Card'
import Button from '../components/Button'
import './DefeatScreen.css'

export default function DefeatScreen({ score, onTryAgain }) {
  return (
    <div className="defeat-screen">
      <Card className="defeat-card">
        <div className="defeat-icon">
          <div className="broken-heart">💔</div>
        </div>
        
        <h1 className="defeat-title">¡Ups!</h1>
        
        <p className="defeat-message">
          Te has quedado sin vidas
        </p>
        
        <div className="defeat-score-container">
          <div className="defeat-score-label">Puntuación Obtenida</div>
          <div className="defeat-score-value">{score}</div>
        </div>
        
        <div className="defeat-tips">
          <h3 className="defeat-tips-title">Consejos para mejorar:</h3>
          <div className="tip">
            <span className="tip-icon">💡</span>
            <span className="tip-text">Lee cada pregunta cuidadosamente</span>
          </div>
          <div className="tip">
            <span className="tip-icon">📖</span>
            <span className="tip-text">Repasa los conceptos básicos de programación</span>
          </div>
          <div className="tip">
            <span className="tip-icon">🎯</span>
            <span className="tip-text">Practica ejecutando código mentalmente</span>
          </div>
        </div>
        
        <div className="defeat-actions">
          <Button 
            variant="primary" 
            size="large" 
            fullWidth 
            onClick={onTryAgain}
          >
            Intentar Nuevamente
          </Button>
        </div>
        
        <div className="defeat-footer">
          <p className="defeat-footer-text">
            No te rindas. ¡La práctica hace al maestro!
          </p>
        </div>
      </Card>
    </div>
  )
}
