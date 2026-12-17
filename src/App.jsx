import './App.css'

import Accueil from './Accueil.jsx'
import APropos from './APropos.jsx'
import CV from './CV.jsx'
import Parcours from './Parcours.jsx'
import TableauDeSynthese from './TableauDeSynthese.jsx'
import Projets from './Projets.jsx'
import VeillesTechnologiques from './VeillesTechnologique.jsx'

function App() {
  return (
    <>
      <header className='header'>
        <nav>
          <a href="#accueil" className='header-link'>EN</a>
          <a href="#a-propos" className='header-link'>A propos</a>
          <a href="#cv" className='header-link'>CV</a>
          <a href="#parcours" className='header-link'>Parcours</a>
          <a href="#tableau-de-synthese" className='header-link'>Tableau de synthèse</a>
          <a href="#projets" className='header-link'>Projets</a>
          <a href="#veilles-technologiques" className='header-link'>Veilles technologiques</a>
        </nav>
      </header>

      <main>
        <Accueil />
        <APropos />
        <CV />
        <Parcours />
        <TableauDeSynthese />
        <Projets />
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
