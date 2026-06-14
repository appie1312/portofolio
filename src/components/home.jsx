import { NavLink } from "react-router-dom";
import homeImageDesktop from "../assets/img/home-img.webp";
import homeImage from "../assets/img/home-img.png";

function HeroVisual({ mobile = false }) {
    return (
        <div className={`hero-visual hero-animate hero-delay-3${mobile ? " hero-visual-mobile" : ""}`}>
            <div className="hero-visual-frame">
                <span className="visual-code code-one" aria-hidden="true">&lt;/&gt;</span>
                <span className="visual-code code-two" aria-hidden="true">{`{ }`}</span>
                <picture>
                    <source srcSet={homeImageDesktop} type="image/webp" />
                    <img
                        src={homeImage}
                        alt="Illustratie van Abdulkadir die aan een website werkt"
                        className="hero-image"
                        width="796"
                        height="602"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                    />
                </picture>
            </div>
            <div className="availability-badge">
                <span aria-hidden="true"></span>
                Developer in opleiding
            </div>
        </div>
    );
}

export default function Home() {
    return (
        <main className="home-page">
            <section className="container hero-section">
                <div className="row align-items-center hero-row g-5">
                    <div className="col-lg-7 hero-content">
                        <p className="hero-label mb-3 hero-animate hero-delay-1">Software development student</p>
                        <div className="hero-visual-inline d-md-none">
                            <HeroVisual mobile />
                        </div>
                        <h1 className="hero-name mb-3 hero-animate hero-delay-2">
                            Abdulkadir<br />Abdalla<span>.</span>
                        </h1>
                        <h2 className="hero-title mb-4 hero-animate hero-delay-3">
                            Ik ben leergierig en wil mezelf verder ontwikkelen als developer.
                        </h2>
                        <p className="hero-intro mb-4">
                            Ik ben Abdulkadir, een developer uit Breukelen, en studeer Software Development aan MBO Utrecht.
                            Ik leer graag full stack werken, maar richt me het liefst op frontend: van een rustig ontwerp
                            in Figma tot een volledige website met React, JavaScript en een API.
                        </p>

                        <div className="d-flex flex-wrap gap-3 mb-5 hero-actions">
                            <NavLink to="/projecten" className="btn btn-dark button-custom px-4 py-2">
                                Bekijk mijn projecten
                                <i className="bi bi-arrow-up-right ms-2" aria-hidden="true"></i>
                            </NavLink>
                            <NavLink to="/over-mij" className="btn btn-outline-dark button-custom px-4 py-2">
                                Leer mij kennen
                            </NavLink>
                        </div>

                        <ul className="hero-facts d-flex flex-wrap gap-3 gap-md-4 p-0 mb-0" aria-label="Korte informatie">
                            <li><strong>Focus</strong><span>Full stack, voorkeur frontend</span></li>
                            <li><strong>Opleiding</strong><span>MBO niveau 4</span></li>
                            <li><strong>Talen</strong><span>Nederlands, Engels & Somalisch</span></li>
                        </ul>
                    </div>
                    <div className="col-lg-5 hero-visual-column">
                        <HeroVisual />
                    </div>
                </div>
            </section>
        </main>
    );
}
