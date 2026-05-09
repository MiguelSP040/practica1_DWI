import Card from '../components/Card'
import Button from '../components/Button'
import './HomeScreen.css'

export default function HomeScreen({ onStartGame, totalQuestions = 4 }) {
  return (
    <div className="home-screen">
      <Card className="home-card">
        <div className="home-icon">
          <div className="code-symbol">&lt;/&gt;</div>
        </div>
        
        <h1 className="home-title">Código Congelado</h1>
        
        <p className="home-description">
          Resuelve retos básicos de programación para avanzar de nivel
        </p>
        
        <div className="home-features">
          <div className="feature">
            <span className="feature-icon">📚</span>
            <span className="feature-text">{totalQuestions} Preguntas</span>
          </div>
          <div className="feature">
            <span className="feature-icon">❤️</span>
            <span className="feature-text">3 Vidas</span>
          </div>
          <div className="feature">
            <span className="feature-icon">⭐</span>
            <span className="feature-text">10 Puntos por Respuesta</span>
          </div>
        </div>
        
        <div className="home-topics">
          <div className="topic-tag">Variables</div>
          <div className="topic-tag">Condicionales</div>
          <div className="topic-tag">Ciclos</div>
          <div className="topic-tag">Funciones</div>
        </div>
        
        <Button 
          variant="primary" 
          size="large" 
          fullWidth 
          onClick={onStartGame}
        >
          Iniciar Juego
        </Button>
        
        <div className="home-footer">
          <p className="home-footer-text">
            Diseñado para estudiantes de primer cuatrimestre
          </p>
        </div>
      </Card>
    </div>
  )
}
