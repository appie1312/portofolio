import { useEffect, useState } from "react";
import "../styles/projecten.scss";

const telecomPreviewSlides = [
    { label: "Home", variant: "telecom-home" },
    { label: "Diensten", variant: "telecom-services" },
    { label: "Prijzen", variant: "telecom-prices" },
    { label: "Over ons", variant: "telecom-about" },
];

function nextSlide(currentIndex, totalSlides) {
    return (currentIndex + 1) % totalSlides;
}

function previousSlide(currentIndex, totalSlides) {
    return (currentIndex - 1 + totalSlides) % totalSlides;
}

function ProjectPreviewSlide({ slide }) {
    const navItems = ["Home", "Diensten", "Prijzen", "Over ons"];

    const previewHeader = (
        <div className="telecom-preview-nav">
            <div className="telecom-preview-brand">
                <span aria-hidden="true">M</span>
                <strong>Maarssen Telecom</strong>
            </div>
            <div className="telecom-preview-links">
                {navItems.map((item) => (
                    <span className={item === slide.label ? "is-active" : ""} key={item}>{item}</span>
                ))}
            </div>
            <b>0346 231 231</b>
        </div>
    );

    if (slide.variant === "telecom-services") {
        return (
            <div className="telecom-preview telecom-preview-services">
                {previewHeader}
                <div className="telecom-page-hero">
                    <span>Reparaties eerst</span>
                    <strong>Telefoon, laptop en PlayStation reparatie in Maarssen.</strong>
                    <p>Kom zonder afspraak langs. We kijken mee en geven duidelijk advies.</p>
                </div>
                <div className="telecom-service-grid">
                    {[
                        ["bi-phone", "Telefoon reparatie", "iPhone, Samsung en andere merken"],
                        ["bi-tablet", "Tablet reparatie", "Scherm, batterij en laadpoort"],
                        ["bi-laptop", "Laptop reparatie", "Controle, onderdelen en advies"],
                        ["bi-controller", "PlayStation reparatie", "HDMI, reiniging en problemen"],
                    ].map(([icon, title, text]) => (
                        <div key={title}>
                            <i className={`bi ${icon}`} aria-hidden="true"></i>
                            <strong>{title}</strong>
                            <span>{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (slide.variant === "telecom-prices") {
        return (
            <div className="telecom-preview telecom-preview-prices">
                {previewHeader}
                <div className="telecom-page-hero telecom-page-hero-prices">
                    <span>Prijzen</span>
                    <strong>Bekijk direct wat uw reparatie kost.</strong>
                    <p>Kies merk, toestel en reparatie voor een duidelijke prijsindicatie.</p>
                </div>
                <div className="telecom-price-tool">
                    <div>
                        <span>1</span>
                        <strong>Uw toestel</strong>
                        <small>iPhone 15 · Schermreparatie</small>
                    </div>
                    <div>
                        <span>2</span>
                        <strong>Prijsindicatie</strong>
                        <b>Prijs tonen</b>
                    </div>
                </div>
            </div>
        );
    }

    if (slide.variant === "telecom-about") {
        return (
            <div className="telecom-preview telecom-preview-about">
                {previewHeader}
                <div className="telecom-page-hero">
                    <span>Lokale telefoonwinkel</span>
                    <strong>Bekend in Maarssen-Dorp.</strong>
                    <p>Een lokale winkel voor reparaties, toestellen, accessoires en PostNL services.</p>
                </div>
                <div className="telecom-about-grid">
                    <div><strong>Kaatsbaan 6</strong><span>3601 EC Maarssen</span></div>
                    <div><strong>PostNL punt</strong><span>Pakketten en service</span></div>
                    <div><strong>Accessoires</strong><span>Hoesjes, laders en bescherming</span></div>
                </div>
            </div>
        );
    }

    return (
        <div className="telecom-preview telecom-preview-home">
            {previewHeader}
            <div className="telecom-preview-hero">
                <div>
                    <span>Reparatiewinkel in Maarssen-Dorp</span>
                    <strong>Reparatie nodig? Kom langs bij Maarssen Telecom.</strong>
                    <p>
                        Reparaties aan iPhone, Samsung, tablet, laptop en PlayStation.
                        Ook voor accessoires, toestellen en PostNL services.
                    </p>
                    <div>
                        <b>Bekijk diensten</b>
                        <b>Kom langs</b>
                    </div>
                </div>
                <figure>
                    <img
                        src="https://maarssentelecom.nl/assets/storefront-hero-1200-BUkjYLXr.webp"
                        alt=""
                        loading="lazy"
                    />
                    <figcaption>Kaatsbaan 6 · Maarssen</figcaption>
                </figure>
            </div>
            <div className="telecom-trust-row">
                <span>Telefoon</span>
                <span>Tablet</span>
                <span>Laptop</span>
                <span>PlayStation</span>
            </div>
        </div>
    );
}

function ProjectPreviewSlider({ slides, browserLabel }) {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((currentIndex) => nextSlide(currentIndex, slides.length));
        }, 5500);

        return () => window.clearInterval(timer);
    }, [slides.length]);

    return (
        <div className="project-preview telecom-project-preview" aria-label={`${browserLabel} previews`}>
            <div className="preview-toolbar">
                <span></span>
                <span></span>
                <span></span>
                <small>{slides[activeSlide].label} · {browserLabel}</small>
            </div>

            <div className="project-preview-frames">
                {slides.map((slide, index) => (
                    <div
                        className={`project-preview-frame${index === activeSlide ? " is-active" : ""}`}
                        key={slide.variant}
                        aria-hidden={index !== activeSlide}
                    >
                        <ProjectPreviewSlide slide={slide} />
                    </div>
                ))}
            </div>

            <button
                className="preview-slider-arrow preview-slider-arrow-left"
                type="button"
                onClick={() => setActiveSlide((currentIndex) => previousSlide(currentIndex, slides.length))}
                aria-label={`Vorige preview van ${browserLabel}`}
            >
                <i className="bi bi-chevron-left" aria-hidden="true"></i>
            </button>

            <button
                className="preview-slider-arrow preview-slider-arrow-right"
                type="button"
                onClick={() => setActiveSlide((currentIndex) => nextSlide(currentIndex, slides.length))}
                aria-label={`Volgende preview van ${browserLabel}`}
            >
                <i className="bi bi-chevron-right" aria-hidden="true"></i>
            </button>
        </div>
    );
}

function ProjectFeatures({ features }) {
    return (
        <ul className="project-features p-0">
            {features.map((feature) => (
                <li key={feature}><i className="bi bi-check2" aria-hidden="true"></i> {feature}</li>
            ))}
        </ul>
    );
}

function ProjectTags({ tags }) {
    return (
        <div className="project-tags" aria-label="Gebruikte technieken">
            {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
    );
}

export default function Projecten() {
    const telecomFeatures = [
        "Website gebouwd voor een lokale telecomzaak",
        "Diensten en contactinformatie duidelijk gepresenteerd",
        "Gehost met Vercel en TransIP, gekoppeld aan Supabase",
    ];

    return (
        <main className="projects-page">
            <section className="container projects-section">
                <div className="row align-items-end g-4 projects-heading">
                    <div className="col-lg-8">
                        <p className="section-label mb-3">Mijn werk</p>
                        <h1 className="projects-title mb-3">Projecten waar ik van heb geleerd.</h1>
                        <p className="projects-intro mb-0">
                            Een selectie van websites en applicaties die ik heb ontworpen, gebouwd en online heb gezet.
                        </p>
                    </div>
                    <div className="col-lg-4">
                        <p className="projects-count mb-0">
                            <strong>01</strong>
                            <span>uitgewerkt project</span>
                        </p>
                    </div>
                </div>

                <article className="featured-project telecom-project">
                    <div className="row g-0 align-items-stretch">
                        <div className="col-lg-7 project-preview-column telecom-preview-column">
                            <ProjectPreviewSlider slides={telecomPreviewSlides} browserLabel="maarssentelecom.nl" />
                        </div>

                        <div className="col-lg-5 project-details-column">
                            <div className="project-details">
                                <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                                    <div>
                                        <p className="project-number mb-2">Project 01</p>
                                        <h2 className="mb-0">Maarssen Telecom</h2>
                                    </div>
                                    <span className="project-status">Website</span>
                                </div>

                                <p className="project-description">
                                    Voor Maarssen Telecom heb ik een moderne website gemaakt met React, SCSS en
                                    Bootstrap. De site is gekoppeld aan Supabase en draait via Vercel en TransIP.
                                </p>

                                <ProjectFeatures features={telecomFeatures} />

                                <ProjectTags tags={["React", "SCSS", "Bootstrap", "Supabase", "Vercel", "TransIP"]} />

                                <a
                                    href="https://maarssentelecom.nl/"
                                    className="btn project-link"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Bekijk website
                                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </article>
            </section>
        </main>
    );
}
