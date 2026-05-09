import './ScoreDisplay.css'

export default function ScoreDisplay({ score }) {
  return (
    <div className="score-display">
      <div className="score-icon">⭐</div>
      <div className="score-content">
        <span className="score-label">Puntos</span>
        <span className="score-value">{score}</span>
      </div>
    </div>
  )
}
