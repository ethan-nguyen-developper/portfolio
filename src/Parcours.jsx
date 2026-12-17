function ParcoursScolaire() {
    return (
        <>
            <div id="parcours" className="parcours">
                <h1 className="parcours-title">Parcours Scolaire</h1>

                <div className="parcours-left-card">
                    <div className="parcours-card-content">
                        <h1 className="parcours-card-text">Brevet</h1>
                        <h2 className="parcours-card-text">Collège Anatole France</h2>
                        <h3>2018-2022</h3>
                    </div>
                </div>

                <div className="parcours-right-card">
                    <div className="parcours-card-content">
                        <h1 className="parcours-card-text">Baccalauréat</h1>
                        <h1 className="parcours-card-text">Général</h1>
                        <h2 className="parcours-card-text">Lycée Sonia Delaunay</h2>
                        <h3>2022-2025</h3>
                        <h4>spécialités : maths, physique-chimie et SES</h4>
                        <h5>option : maths expertes</h5>
                    </div>
                </div>

                <div className="parcours-left-card">
                    <div className="parcours-card-content">
                        <h1 className="parcours-card-text">BTS SIO</h1>
                        <h2 className="parcours-card-text">IPSSI SQY</h2>
                        <h3>2025 - aujourd'hui</h3>
                        <h4>option : SLAM</h4>
                    </div>
                </div>
            </div>

            <div id="parcours-professionnel" className="parcours">
                <h1 className="parcours-title">Parcours Professionnel</h1>

                <div className="parcours-left-card">
                    <div className="parcours-card-content">
                        <h1 className="parcours-card-text">Stage</h1>
                        <h2 className="parcours-card-text">Thales</h2>
                        <h3>2022</h3>
                        <h4>78990 Élancourt</h4>
                    </div>
                </div>

                <div className="parcours-right-card">
                    <div className="parcours-card-content">
                        <h1 className="parcours-card-text">Stage</h1>
                        <h2 className="parcours-card-text">Eno Events</h2>
                        <h3>2026</h3>
                        <h4>4 route de Gisy, Burospace Building 2, 91570 Bièvres</h4>
                    </div>
                </div>

                <div className="parcours-left-card">
                    <div className="parcours-card-content">
                        <h1 className="parcours-card-text">Alternance</h1>
                        <h2 className="parcours-card-text">Eno Events</h2>
                        <h3>2026 - aujourd'hui</h3>
                        <h4>4 route de Gisy, Burospace Building 2, 91570 Bièvres</h4>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ParcoursScolaire