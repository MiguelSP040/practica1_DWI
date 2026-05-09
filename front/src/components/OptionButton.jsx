import { useState } from 'react'
import './OptionButton.css'

export default function OptionButton({ 
  option, 
  onSelect, 
  disabled,
  showResult,
  isCorrect 
}) {
  const [isSelected, setIsSelected] = useState(false)

  const handleClick = () => {
    if (disabled) return
    setIsSelected(true)
    setTimeout(() => {
      onSelect(option)
    }, 300)
  }

  let className = 'option-button'
  
  if (showResult) {
    if (isCorrect) {
      className += ' option-button-correct'
    } else if (isSelected) {
      className += ' option-button-incorrect'
    }
  } else if (isSelected) {
    className += ' option-button-selected'
  }
  
  if (disabled) {
    className += ' option-button-disabled'
  }

  return (
    <button
      className={className}
      onClick={handleClick}
      disabled={disabled}
    >
      <span className="option-letter">{option.id.toUpperCase()}</span>
      <span className="option-text">{option.text}</span>
    </button>
  )
}
