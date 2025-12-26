import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import hexatombeLogo from './assets/images/hexatombe.png'
import './App.css'
import tomSound from './assets/sounds/TOMMM.mp3'

function App() {
  const [count, setCount] = useState(0)
  const [redMode, setRedMode] = useState(false)

  const playSound = () => {
    const audio = new Audio(tomSound)
    audio.play()
    setRedMode(true)
  }

  const handleNoClick = () => {
    window.location.href = "https://wa.me/5528999699353?text=foi%20mal%20te%20odeio%20vc%20%C3%A9%20um%20bobao"
  }

  return (
    <div className={`container ${redMode ? 'red-mode' : ''}`}>
      <section>
              <div>{redMode ? 'aguardo sua presença' : 'Oi Quer Assitir o Epsisodio Final de'}</div>
              <div><img src={hexatombeLogo} alt="logo" /></div>
              <div>{redMode ? 'no Discord' : 'Comigo?'}</div>
              <div><button onClick={playSound}>SIM</button> <button onClick={handleNoClick}>NÃO</button></div>
      </section>
    </div>
  )
}

export default App
