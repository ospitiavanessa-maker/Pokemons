import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import './App.css'
import PokemonDetail from './pages/PokemonDetail'
import Favoritos from './pages/Favoritos'

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
        <Route path="/favorites" element={<Favoritos />} />
      </Routes>
    </>
  )
}

export default App