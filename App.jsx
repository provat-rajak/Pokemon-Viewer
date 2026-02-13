import './App.css'
import Pokedex from './components/Pokedex/Pokedex'
import CustomRoutes from './routes/CustomRoutes'
import { Link } from 'react-router'


function App() {


  return (
    <div className='main'>
      <Link to={"/"}>POKEDEX</Link>
      <CustomRoutes/>
    </div>
  )
}

export default App
