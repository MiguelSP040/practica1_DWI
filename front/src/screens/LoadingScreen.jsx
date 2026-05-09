import './LoadingScreen.css'

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-icon">
          <div className="code-symbol-loading">&lt;/&gt;</div>
        </div>
        <h2 className="loading-title">Código Congelado</h2>
        <div className="loading-spinner"></div>
        <p className="loading-text">Cargando preguntas...</p>
      </div>
    </div>
  )
}
