import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const[color, setColor] = useState('red')

  return (
    <>
      <div className = "w-full h-screen flex flex-col items-center justify-center gap-4"
        style={{backgroundColor: color}}>
          <div clasName = "flex gap-4 flex-wrap items-center justify-center bottom-12 insert-x-0 px-2">
            <div className = "fixed flex-wrap justify-center gap-4 shadow-2xl bg-white px-3 py-2 rounded-xl">
              <button className = "outline-none px-4 rounded-full"
                style={{backgroundColor: 'red'}}
                onClick={() => setColor('red')}
            >Red</button>
              <button className = "outline-none px-4 rounded-full"
                style={{backgroundColor: 'yellow'}}
                onClick={() => setColor('yellow')}
            >Yellow</button>
              <button className = "outline-none px-4 rounded-full"
                style={{backgroundColor: 'blue'}}
                onClick={() => setColor('blue')}
            >Blue</button>
              <button className = "outline-none px-4 rounded-full"
                  style={{backgroundColor: 'purple'}}
                onClick={() => setColor('purple')}
            >Purple</button>
      

            </div>
           
          </div>
      </div>
    </>
    )
}

export default App
