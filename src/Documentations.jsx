import { Link } from 'react-router-dom'

function Documentations() {
    return (
        <>
            <h1>Veuillez trouver le "tableau de synthèse" et</h1>
            <h1>toutes les documentations relatives à ma</h1>
            <h1>formation et mes projets en entreprise</h1>

            <div>
                <a href="#">Visualiser mon tableau de synthèse en pdf</a>
                <br /><a href="#">Télécharger mon tableau de synthèse en version modifiable</a>
            </div>

            <h2>Mes réalisations</h2>

            <div>
                <Link to="/ecole">Projets école</Link>
                <br /><Link to="/entreprise">Projets entreprise</Link>
            </div>
        </>
    )
}

export default Documentations