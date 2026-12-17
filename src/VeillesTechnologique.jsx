function VeillesTechnologiques() {
    return (
        <>
            <div id="veilles-technologiques" className="veilles-technologiques">
                <h1 className="veilles-technologiques-title">
                    Veilles Technologiques
                </h1>

                <div className="veilles-technologiques-content">
                    <div className="veilles-technologiques-card-content">
                        <h1 className="veilles-technologiques-titles">Bun JS</h1>
                        <h2 className="veilles-technologiques-subtitles">20/10/2026-19/12/2026</h2>

                        <div className="veilles-technologiques-links">
                            <a href="/veilles-technologiques/bun-js-fiche-technique.pdf" className="veilles-technologiques-link" target="_blank">Fiche Technique</a>
                            <a href="/veilles-technologiques/bun-js-presentation.pdf" className="veilles-technologiques-link" target="_blank">Présentation</a>
                        </div>

                        <p className="veilles-technologiques-presentation">Tout d’abord, Bun est un environnement de développement JavaScript et TypeScript, 
                        que l’on appelle également un runtime. Un runtime, ou environnement d’exécution, est un ensemble de composants qui 
                        permet de faire fonctionner un programme. Il fournit notamment un moteur JavaScript, des interfaces de programmation et 
                        différents mécanismes nécessaires à l’exécution du code...</p>
                    </div>

                    <div className="veilles-technologiques-card-content">
                        <h1 className="veilles-technologiques-titles">Clean</h1>
                        <h1 className="veilles-technologiques-titles">Architecture</h1>
                        <h2 className="veilles-technologiques-subtitles">05/01/2026-03/04/2026</h2>

                        <div className="veilles-technologiques-links">
                            <a href="/veilles-technologiques/clean-architecture-fiche-technique.pdf" className="veilles-technologiques-link" target="_blank">Fiche Technique</a>
                            <a href="/veilles-technologiques/clean-architecture-presentation.pdf" className="veilles-technologiques-link" target="_blank">Présentation</a>
                        </div>

                        <p className="veilles-technologiques-presentation">La Clean Architecture est une manière d’organiser le code d’une application en 
                        plusieurs couches, chacune ayant un rôle précis. L’objectif est d’éviter que toutes les fonctionnalités soient mélangées dans les 
                        mêmes fichiers ou dépendent directement les unes des autres. On distingue principalement quatre éléments : les entités, les cas d’usage, les 
                        adaptateurs d’interface et les frameworks et outils externes...</p>
                    </div>

                    <div className="veilles-technologiques-card-content">
                        <h1 className="veilles-technologiques-titles">Assistants</h1>
                        <h1 className="veilles-technologiques-titles">de code</h1>
                        <h2 className="veilles-technologiques-subtitles">14/09/2026-18/12/2026</h2>
                        <div className="veilles-technologiques-links">
                            <a href="/veilles-technologiques/assistants-de-code-fiche-technique.pdf" className="veilles-technologiques-link" target="_blank">Fiche Technique</a>
                            <a href="/veilles-technologiques/assistants-de-code-presentation.pdf" className="veilles-technologiques-link" target="_blank">Présentation</a>
                        </div>

                        <p className="veilles-technologiques-presentation">Les assistants de code proposent plusieurs fonctionnalités qui facilitent le 
                        travail des développeurs. Tout d'abord, ils permettent de générer automatiquement du code. Par 
                        exemple, un développeur peut demander à l'intelligence artificielle de créer une 
                        fonction Python permettant de calculer la moyenne d'une liste de nombres. L'assistant peut alors proposer directement une solution. 
                        Ils peuvent également aider à corriger les erreurs, que l'on appelle des bugs. En analysant le code, ils peuvent identifier une erreur, expliquer son origine et 
                        proposer une correction...</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default VeillesTechnologiques