import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';

import Home from './components/Home';
import Ofertas from './components/Ofertas';
import Hombres from './components/Hombres';
import Mujeres from './components/Mujeres';
import Joyeria from './components/Joyeria';

import Login from './components/Login'; 
import Footer from './components/Footer'

function App() {

  return (
     <Router>
      <Header />
      <Routes>
        <Route path="/admin" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/ofertas" element={<Ofertas />} />
        <Route path="/Hombres" element={<Hombres />} />
        <Route path="/Mujeres" element={<Mujeres />} />
        <Route path="/Joyeria" element={<Joyeria />} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
