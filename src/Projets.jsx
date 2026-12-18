function Projets() {
    return (
        <>
            <div id="projets" className="projets">
                <h1 className="projets-title">
                    Projets scolaires & Projets professionnels
                </h1>

                <div className="projets-scolaire">
                    <div className="projets-card-content">
                        <h1 className="projets-titles">AP 1 (Création</h1>
                        <h1 className="projets-titles">d'une entreprise</h1>
                        <h1 className="projets-titles">fictive,</h1>
                        <h1 className="projets-titles">"Infinitech")</h1>
                        <h2 className="projets-subtitles">20/10/2025-19/12/2025</h2>

                        <div className="projets-links">
                            <a href="/ap1/fiche-technique.pdf" className="projets-link" target="_blank">Fiche Technique</a>
                            <a href="/ap1/fiche-de-poste1.pdf" className="projets-link" target="_blank">Fiche De Poste 1</a>
                            <a href="/ap1/fiche-de-poste2.pdf" className="projets-link" target="_blank">Fiche De Poste 2</a>
                            <a href="/ap1/fiche-de-poste3.pdf" className="projets-link" target="_blank">Fiche De Poste 3</a>
                            <a href="/ap1/fiche-de-poste4.pdf" className="projets-link" target="_blank">Fiche De Poste 4</a>
                            <a href="/ap1/kbis.pdf" className="projets-link" target="_blank">KBIS</a>
                            <a href="/ap1/facture1.pdf" className="projets-link" target="_blank">Facture 1</a>
                            <a href="/ap1/facture2.pdf" className="projets-link" target="_blank">Facture 2</a>
                            <a href="/ap1/presentation.pdf" className="projets-link" target="_blank">Présentation</a>
                        </div>
                    </div>

                    <div className="projets-card-content">
                        <h1 className="projets-titles">AP 2 (Répondre</h1>
                        <h1 className="projets-titles">aux besoins</h1>
                        <h1 className="projets-titles">d'évolutions</h1>
                        <h1 className="projets-titles">d'un client,</h1>
                        <h1 className="projets-titles">"M2L")</h1>
                        <h2 className="projets-subtitles">05/01/2026-03/04/2026</h2>

                        <div className="projets-links">
                            <a href="/ap2/cahier-des-charges.pdf" className="projets-link" target="_blank">Cahier Des Charges</a>
                            <a href="/ap2/diagramme-de-gantt.xlsx" className="projets-link" target="_blank">Télécharger le Diagramme De Gantt</a>
                            <a href="/ap2/documentation-client.pdf" className="projets-link" target="_blank">Documentation Client</a>
                            <a href="/ap2/mcd.drawio" className="projets-link" target="_blank" download="mcd.drawio">Télécharger le MCD</a>
                        </div>
                    </div>

                    <div className="projets-card-content">
                        <h1 className="projets-titles">AP 3</h1>
                        <h1 className="projets-titles">(Développer une</h1>
                        <h1 className="projets-titles">application web,</h1>
                        <h1 className="projets-titles">"M2L")</h1>
                        <h2 className="projets-subtitles">En cours</h2>
                        <div className="projets-links">
                            <a href="https://github.com/ethan-nguyen-developper/m2l" className="projets-link" target="_blank">Lien vers le repository sur Github</a>
                        </div>
                    </div>
                </div>

                <div className="projets-professionnel">
                    <div className="projets-card-content">
                        <h1 className="projets-titles">Site de</h1>
                        <h1 className="projets-titles">stockage</h1>
                        <h2 className="projets-subtitles">Eno Events</h2>
                        <h3>27 Avril - 26 Juin 2026</h3>

                        <ul>
                            <li>Ajout de state save qui permet de tout sauvegarder (nombre d'éléments sur 
                            la page, emplacement de la barre de scroll) sur un site de stockage</li>
                            <li>Ajout d'un import csv, qui permet d'importer une liste de produits sur le 
                            stock</li>
                            <li>Ajout d'un système de permissions sur un site de stockage en ligne</li>
                            <li>Ajout d'un système de catégories sur un site de stock, qui permet de trier les 
                            produits sav par catégorie</li>
                            <li>Ajout d'un moyen de sauvegarder la langue choisie par l'utilisateur en BDD</li>
                        </ul>

                        <h4>Languages utilisés :</h4>
                        <ul>
                            <li>Laravel</li>
                        </ul>
                    </div>

                    <div className="projets-card-content">
                        <h1 className="projets-titles">Summer Games</h1>
                        <h1 className="projets-titles">Tour</h1>
                        <h2 className="projets-subtitles">Eno Events</h2>
                        <h3>27 Avril - 26 Juin 2026</h3>

                        <div className="projets-links">
                            <a href="https://summer-games-tour.fr/" className="projets-link" target="_blank">Lien vers le site</a>
                        </div>

                        <h4>Ajout de contenu sur le site :</h4>
                        <ul>
                            <li>Jeux</li>
                            <li>FAQ</li>
                            <li>Partenaires</li>
                        </ul>
                    </div>

                    <div className="projets-card-content">
                        <h1 className="projets-titles">Play In Paris</h1>
                        <h2 className="projets-subtitles">Eno Events</h2>
                        <h3>7 Septembre - 23 Octobre 2026</h3>

                        <div className="projets-links">
                            <a href="https://www.play-in-paris.fr/" className="projets-link" target="_blank">Lien vers le site</a>
                        </div>

                        <ul>
                            <li>Ajout de la page de maintenance sur le site du Play in Paris 2026</li>
                            <li>Mise à jour du site du Play in Paris 2025 pour le Play in Paris 2026</li>
                            <li>Ajout d'une page édition 2025 sur le site du Play in Paris 2026</li>
                        </ul>

                        <h4>Languages utilisés :</h4>
                        <ul>
                            <li>Laravel</li>
                        </ul>
                    </div>

                    <div className="projets-card-content">
                        <h1 className="projets-titles">Plateforme RH</h1>
                        <h2 className="projets-subtitles">Eno Events</h2>
                        <h3>En cours</h3>

                        <ul>
                            <li>Rédaction du cahier des charges</li>
                            <li>Création du site</li>
                            <li>Mise en place de la plateforme</li>
                        </ul>

                        <h4>Languages utilisés :</h4>
                        <ul>
                            <li>Laravel</li>
                            <li>Inertia JS</li>
                            <li>Vue 3</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Projets