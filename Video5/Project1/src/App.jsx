import React, { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15)

  const addValue = () => {
    // Using the below method the state will be updated only once and the value will be incremented by 1 only.
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // Using the below method the state will be updated 4 times and the value will be incremented by 4.
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
  }

  const subtractValue = () => {
    setCounter(counter - 1)
    setCounter(counter - 1)
    setCounter(counter - 1)
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>Hello Guys</h1>

      <h2>Counter value : {counter}</h2>

      <button
      onClick = {addValue}
      >Add Value</button>
      <br />
  <button onClick = {subtractValue}>Subtract Value</button>
    </>
  )
}

export default App
