import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

export default function App() {
  const [count, setCount] = useState(0)

  console.log("Renderizando o compoñente...")
  document.title = `Contador: ${count}`

  window.addEventListener

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        +
      </button>
  </div>
  )

}



