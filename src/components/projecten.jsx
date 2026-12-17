import "../styles/projecten.scss";

const projects = [
    {
        number: "Project 01",
        name: "Podcast Jungle",
        type: "Website",
        description: "De website van Podcast Jungle.",
        kind: "podcast-jungle",
    },
    {
        number: "Project 02",
        name: "Human European Law Review",
        type: "Layout · 2026",
        description: "Voor Human European Law Review heb ik de layout verzorgd voor de editie van 2026.",
        kind: "human-european",
    },
];

function ProjectPreview({ project }) {
    if (project.kind === "podcast-jungle") {
        return (
            <div className="project-art podcast-jungle-art" aria-label="Websiteconcept van Podcast Jungle">
                <div className="podcast-browser-bar"><i></i><i></i><i></i><span>podcast jungle</span></div>
                <div className="podcast-art-content">
                    <p>PODCAST WEBSITE</p>
                    <strong>Podcast<br />Jungle.</strong>
                    <span>Een website voor Podcast Jungle.</span>
                    <div className="podcast-art-player">
                        <b aria-hidden="true">▶</b>
                        <span><strong>Podcast Jungle</strong><small>Website</small></span>
                        <small aria-hidden="true">♪</small>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="project-art human-european-art" aria-label="Layoutconcept van Human European Law Review 2026">
            <div className="law-review-paper">
                <p>HUMAN EUROPEAN</p>
                <p>LAW REVIEW</p>
                <span className="law-review-rule"></span>
                <strong>HUMAN<br />EUROPEAN<br />LAW REVIEW</strong>
                <span className="law-review-edition">LAYOUT<br />2026</span>
                <span className="law-review-footer">HUMAN EUROPEAN LAW REVIEW · 2026</span>
            </div>
            <div className="law-review-caption">Editorial layout · 2026</div>
        </div>
    );
}

function ProjectCard({ project }) {
    return (
        <article className={`featured-project project-card project-card-${project.kind}`}>
            <div className="row g-0 align-items-stretch">
                <div className="col-lg-7 project-preview-column">
                    <ProjectPreview project={project} />
                </div>
                <div className="col-lg-5 project-details-column">
                    <div className="project-details">
                        <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                            <div>
                                <p className="project-number mb-2">{project.number}</p>
                                <h2 className="mb-0">{project.name}</h2>
                            </div>
                            <span className="project-status">{project.type}</span>
                        </div>
                        <p className="project-description">{project.description}</p>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default function Projecten() {
    return (
        <main className="projects-page" id="main-content" tabIndex={-1}>
            <section className="container projects-section">
                <div className="row align-items-end g-4 projects-heading">
                    <div className="col-lg-8">
                        <p className="section-label mb-3">Mijn werk</p>
                        <h1 className="projects-title mb-3">Projecten waar ik van heb geleerd.</h1>
                        <p className="projects-intro mb-0">
                            Een selectie van websites en layouts waaraan ik heb gewerkt.
                        </p>
                    </div>
                    <div className="col-lg-4">
                        <p className="projects-count mb-0">
                            <strong>02</strong>
                            <span>uitgewerkte projecten</span>
                        </p>
                    </div>
                </div>

                <div className="project-list">
                    {projects.map((project) => <ProjectCard key={project.kind} project={project} />)}
                </div>
            </section>
        </main>
    );
}
