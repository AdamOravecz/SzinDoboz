import { useState } from 'react'
import './App.css'

const ColorSelector = ({ colors, onSelect }) => {
  return (
    <div className="color-selector">
      <div className="selector-buttons">
        {colors.map((color, index) => (
          <button
            key={index}
            onClick={() => onSelect(color.value)}
            style={{ margin: '5px' }}
          >
            {color.name}
          </button>
        ))}
      </div>
    </div>
  )
}

const getContrastColor = (color) => {
  try {

    const ctx = document.createElement('canvas').getContext('2d')
    ctx.fillStyle = color
    const normalized = ctx.fillStyle 

    let r = 255, g = 255, b = 255
    if (normalized.startsWith('#')) {
      const s = normalized.slice(1)
      const rr = s.length === 3 ? s[0] + s[0] : s.substring(0, 2)
      const gg = s.length === 3 ? s[1] + s[1] : s.substring(2, 4)
      const bb = s.length === 3 ? s[2] + s[2] : s.substring(4, 6)
      r = parseInt(rr, 16)
      g = parseInt(gg, 16)
      b = parseInt(bb, 16)
    } else if (normalized.startsWith('rgb')) {
      const parts = normalized.match(/\d+/g)
      if (parts && parts.length >= 3) {
        r = parseInt(parts[0], 10)
        g = parseInt(parts[1], 10)
        b = parseInt(parts[2], 10)
      }
    }
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    return brightness > 128 ? '#000' : '#fff'
  } catch {
    return '#fff'
  }
}

const ColorBox = ({ colorName, colorValue }) => {
  const textColor = getContrastColor(colorValue)
  return (
    <div
      style={{
        backgroundColor: colorValue,
        width: '200px',
        height: '200px',
        margin: '20px auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <p style={{ color: textColor, textAlign: 'center' }}> Kiválasztott szín: {colorName}</p>
    </div>
  )
}

export const App = () => {
  const [selectedColor, setSelectedColor] = useState({ name: 'fehér', value: '#ffffff' })
  const colors = [
    { name: 'piros', value: 'red' },
    { name: 'zöld', value: 'green' },
    { name: 'kék', value: 'blue' },
    { name: 'sárga', value: 'yellow' },
    { name: 'rózsaszín', value: 'pink' }
  ]
  return (
    <div className="app">
      <h2>Színválasztó</h2>
      <ColorSelector
        colors={colors}
        onSelect={(colorValue) => {
          const selected = colors.find(color => color.value === colorValue)
          setSelectedColor(selected)
        }}
      />
      <ColorBox colorName={selectedColor.name} colorValue={selectedColor.value} />
    </div>
  )
}

export default App
