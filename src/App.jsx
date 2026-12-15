import './App.css'

// import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'

import Home from './Home.jsx'
import Documentations from './Documentations.jsx'
import Ecole from './Ecole.jsx'
import Entreprise from './Entreprise.jsx'
import ParcoursScolaire from './ParcoursScolaire.jsx'
import ParcoursProfessionnel from './ParcoursProfessionnel.jsx'

function App() {
  return (
    <>
      {/* <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> | {" "}
          <Link to="/documentations">Documentations</Link> | {" "}
          <Link to="/parcours-scolaire">Parcours Scolaire</Link> | {" "}
          <Link to="/parcours-professionnel">Parcours Professionnel</Link> | {" "}
        </nav>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/documentations' element={<Documentations />} />
          <Route path='/ecole' element={<Ecole />} />
          <Route path='/entreprise' element={<Entreprise />} />
          <Route path='/parcours-scolaire' element={<ParcoursScolaire />} />
          <Route path='/parcours-professionnel' element={<ParcoursProfessionnel />} />
        </Routes>
      </BrowserRouter> */}

      <Home />
      <ParcoursScolaire />
      <ParcoursProfessionnel />
      <Documentations />
      <Ecole />
      <Entreprise />
    </>
  )
}

export default App
