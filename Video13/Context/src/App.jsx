import './App.css'
import UserContextProvider from './Context/UserContextProvider.jsx'
import Login from './components/Login.jsx'
import Profile from './components/Profile.jsx'

function App() {

  return (
    <UserContextProvider>
    <div>Hello There</div>
    <Login/>
    <Profile/>
    </UserContextProvider>
  )
}

export default App
