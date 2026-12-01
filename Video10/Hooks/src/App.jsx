import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'
function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [character, setCharacter] = useState(false)
  const [Password, setPassword] = useState('')
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(number) {
      str += "0123456789";
    }
    if(character) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, number, character]);
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  const passwordRef = useRef(null);
  const copyPassword = useCallback(() => {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(Password);
  }, [Password]);

  // const copyPassword = () => {
  //   navigator.clipboard.writeText(Password);
  // };
  return (
    <>
      <h1 className="text-3xl font-bold flex justify-center p-4">
        Password Generator
      </h1>
      <div className="text-white bg-black w-full max-w-md flex flex-col items-center justify-center gap-4 mx-auto">
        <div className="flex p-4 flex-col gap-4 w-full rounded-lg overflow-hidden mb-4">
          <input
            placeholder="Password"
            type="text"
            className="w-full p-2 border rounded-lg"
            value={Password}
            readOnly
            ref={passwordRef}
          />
          <button
          onClick={copyPassword}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-2">
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={number}
              onChange={() => setNumber((prev) => !prev)}
            />
            <label>Include Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={character}
              onChange={() => setCharacter((prev) => !prev)}
            />
            <label>Include Special Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}
export default App
