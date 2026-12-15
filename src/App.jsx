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
      <header className='header'>
        <a href="#accueil">Accueil</a> | {" "}
        <a href="#parcours-scolaire">Parcours scolaire</a> | {" "}
        <a href="#parcours-professionnel">Parcours professionnel</a> | {" "}
        <a href="#tableau-de-synthèse">Tableau de synthèse</a> | {" "}
        <a href="#projets-scolaires">Projets scolaires</a> | {" "}
        <a href="#projets-professionnels">Projets professionnels</a> | {" "}
        <a href="#veilles-technologiques">Veilles technologiques</a>
      </header>

      <main>
        <Home />
        <ParcoursScolaire />
        <ParcoursProfessionnel />
        <Documentations />
        <Ecole />
        <Entreprise />
        <Veilles />
      </main>
      

      <footer className='footer'>
        <p>&copy; Ethan Nguyen 2026</p>
      </footer>
    </>
  )
}

export default App
