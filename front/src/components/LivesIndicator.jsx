import './LivesIndicator.css'

export default function LivesIndicator({ lives, maxLives = 3 }) {
  return (
    <div className="lives-indicator">
      <span className="lives-label">Vidas:</span>
      <div className="lives-hearts">
        {Array.from({ length: maxLives }).map((_, index) => (
          <span 
            key={index} 
            className={`heart ${index < lives ? 'heart-active' : 'heart-inactive'}`}
          >
            ❤️
          </span>
        ))}
      </div>
    </div>
  )
}
