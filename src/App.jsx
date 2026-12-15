import './App.css'

// import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'

import Home from './Home.jsx'
import Documentations from './Documentations.jsx'
import Ecole from './Ecole.jsx'
import Entreprise from './Entreprise.jsx'
import ParcoursScolaire from './ParcoursScolaire.jsx'
import ParcoursProfessionnel from './ParcoursProfessionnel.jsx'
import Veilles from './Veilles.jsx'

function App() {
  return (
    <>
      <Home />
      <ParcoursScolaire />
      <ParcoursProfessionnel />
      <Documentations />
      <Ecole />
      <Entreprise />
      <Veilles />
    </>
  )
}

export default App
