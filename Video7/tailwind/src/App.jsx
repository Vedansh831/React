import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='p-20 m-20'>Hello this is the testing of the tailwind CSS</div>
    <Card username="John Doe" />
    <Card username="Jane Smith" />
    </>
  )
}

export default App
