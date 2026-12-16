import './App.css'

// import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'

import Accueil from './Accueil.jsx'
import APropos from './APropos.jsx'
import CV from './CV.jsx'
import ParcoursScolaire from './ParcoursScolaire.jsx'
import ParcoursProfessionnel from './ParcoursProfessionnel.jsx'
import TableauDeSynthese from './TableauDeSynthese.jsx'
import ProjetsScolaires from './ProjetsScolaires.jsx'
import ProjetsProfessionnels from './ProjetsProfessionnels.jsx'
import VeillesTechnologiques from './VeillesTechnologiques.jsx'

function App() {
  return (
    <>
      <header className='header'>
        <a href="#accueil" className='header-link'>Accueil</a>
        <a href="#a-propos" className='header-link'>A propos</a>
        <a href="#cv" className='header-link'>CV</a>
        <a href="#parcours-scolaire" className='header-link'>Parcours scolaire</a>
        <a href="#parcours-professionnel" className='header-link'>Parcours professionnel</a>
        <a href="#tableau-de-synthese" className='header-link'>Tableau de synthèse</a>
        <a href="#projets-scolaires" className='header-link'>Projets scolaires</a>
        <a href="#projets-professionnels" className='header-link'>Projets professionnels</a>
        <a href="#veilles-technologiques" className='header-link'>Veilles technologiques</a>
      </header>

      <main>
        <Accueil />
        <APropos />
        <CV />
        <ParcoursScolaire />
        <ParcoursProfessionnel />
        <TableauDeSynthese />
        <ProjetsScolaires />
        <ProjetsProfessionnels />
        <VeillesTechnologiques />
      </main>
      

      <footer className='footer'>
        <p>&copy;</p>
        <p className='footer-copyright-content'>Ethan Nguyen 2026</p>
      </footer>
    </>
  )
}

export default App
