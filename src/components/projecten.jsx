import { NavLink } from "react-router-dom";

export default function Projecten() {
    const drivingSchoolUrl = import.meta.env.VITE_AUTORIJSCHOOL_URL || (import.meta.env.DEV ? "http://127.0.0.1:8000" : "");

    return (
        <main className="projects-page">
            <section className="container projects-section">
                <div className="row align-items-end g-4 projects-heading">
                    <div className="col-lg-8">
                        <p className="section-label mb-3">Mijn werk</p>
                        <h1 className="projects-title mb-3">Projecten waar ik van heb geleerd.</h1>
                        <p className="projects-intro mb-0">
                            Hier laat ik zien wat ik tijdens mijn opleiding heb gebouwd. Bij ieder project oefen ik met
                            nieuwe technieken en probeer ik de website duidelijker en gebruiksvriendelijker te maken.
                        </p>
                    </div>
                    <div className="col-lg-4">
                        <p className="projects-count mb-0">
                            <strong>02</strong>
                            <span>uitgewerkte projecten</span>
                        </p>
                    </div>
                </div>

                <article className="featured-project">
                    <div className="row g-0 align-items-stretch">
                        <div className="col-lg-7 project-preview-column">
                            <div className="project-preview" aria-hidden="true">
                                <div className="preview-toolbar">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <small>pokemon-team.app</small>
                                </div>
                                <div className="preview-content">
                                    <div className="preview-copy">
                                        <span className="preview-label">Pokémon team builder</span>
                                        <strong>Bouw jouw eigen team.</strong>
                                        <div className="preview-button">Start met kiezen</div>
                                    </div>
                                    <div className="preview-cards">
                                        <div className="pokemon-preview-card preview-card-one">
                                            <i className="bi bi-lightning-charge-fill"></i>
                                        </div>
                                        <div className="pokemon-preview-card preview-card-two">
                                            <i className="bi bi-droplet-fill"></i>
                                        </div>
                                        <div className="pokemon-preview-card preview-card-three">
                                            <i className="bi bi-fire"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5 project-details-column">
                            <div className="project-details">
                                <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                                    <div>
                                        <p className="project-number mb-2">Project 01</p>
                                        <h2 className="mb-0">Pokémon API</h2>
                                    </div>
                                    <span className="project-status">Schoolproject</span>
                                </div>

                                <p className="project-description">
                                    Een interactieve React-app waarin je Pokémon bekijkt, details opvraagt en zelf teams
                                    samenstelt. De gegevens worden rechtstreeks opgehaald uit de PokéAPI.
                                </p>

                                <ul className="project-features p-0">
                                    <li><i className="bi bi-check2" aria-hidden="true"></i> Data ophalen uit een API</li>
                                    <li><i className="bi bi-check2" aria-hidden="true"></i> Meerdere pagina&apos;s met React Router</li>
                                    <li><i className="bi bi-check2" aria-hidden="true"></i> Eigen Pokémon-teams samenstellen</li>
                                </ul>

                                <div className="project-tags" aria-label="Gebruikte technieken">
                                    <span>React</span>
                                    <span>JavaScript</span>
                                    <span>REST API</span>
                                    <span>Bootstrap</span>
                                </div>

                                <NavLink to="/projecten/pokemon" className="btn project-link">
                                    Bekijk het project
                                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </article>

                <article className="featured-project driving-project">
                    <div className="row g-0 align-items-stretch">
                        <div className="col-lg-5 project-details-column order-2 order-lg-1">
                            <div className="project-details">
                                <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                                    <div>
                                        <p className="project-number mb-2">Project 02</p>
                                        <h2 className="mb-0">Autorijschool Rijvaardig</h2>
                                    </div>
                                    <span className="project-status">Laravel</span>
                                </div>

                                <p className="project-description">
                                    Een beheeromgeving voor een autorijschool waarin instructeurs, lesvoertuigen en
                                    voertuigtoewijzingen overzichtelijk worden bijgehouden.
                                </p>

                                <ul className="project-features p-0">
                                    <li><i className="bi bi-check2" aria-hidden="true"></i> Instructeurs en voertuigen beheren</li>
                                    <li><i className="bi bi-check2" aria-hidden="true"></i> Voertuigen koppelen en wijzigen</li>
                                    <li><i className="bi bi-check2" aria-hidden="true"></i> MySQL stored procedures gebruiken</li>
                                </ul>

                                <div className="project-tags" aria-label="Gebruikte technieken">
                                    <span>Laravel</span>
                                    <span>PHP</span>
                                    <span>MySQL</span>
                                    <span>Bootstrap</span>
                                </div>

                                {drivingSchoolUrl ? (
                                    <a href={drivingSchoolUrl} target="_blank" rel="noreferrer" className="btn project-link">
                                        Bekijk het project
                                        <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                                    </a>
                                ) : (
                                    <span className="project-link project-link-disabled" aria-disabled="true">
                                        Demo binnenkort online
                                        <i className="bi bi-clock" aria-hidden="true"></i>
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="col-lg-7 project-preview-column driving-preview-column order-1 order-lg-2">
                            <div className="project-preview driving-preview" aria-hidden="true">
                                <div className="preview-toolbar">
                                    <span></span><span></span><span></span><small>rijvaardig.local</small>
                                </div>
                                <div className="driving-preview-content">
                                    <div className="driving-preview-nav">
                                        <strong><span>R</span> Rijvaardig</strong>
                                        <div>Dashboard&nbsp;&nbsp; Instructeurs&nbsp;&nbsp; Voertuigen</div>
                                    </div>
                                    <div className="driving-preview-hero">
                                        <p>Rijschoolbeheer</p>
                                        <strong>Alles voor een duidelijk wagenpark.</strong>
                                        <span>Beheer instructeurs en lesvoertuigen vanuit één omgeving.</span>
                                    </div>
                                    <div className="driving-preview-cards">
                                        <div><b>Instructeurs</b><span>Medewerkers bekijken</span></div>
                                        <div><b>Wagenpark</b><span>Voertuigen beheren</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </section>
        </main>
    );
}
