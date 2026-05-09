import './ProgressBar.css'

export default function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100

  return (
    <div className="progress-bar-container">
      <div className="progress-bar-labels">
        <span className="progress-bar-text">Progreso</span>
        <span className="progress-bar-count">{current} / {total}</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  )
}
