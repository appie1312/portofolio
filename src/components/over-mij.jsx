import { useState } from "react";
import Progressbar from "./progressbar";

const frontendSkills = [
    {
        name: "HTML & CSS",
        level: "Zelfstandig",
        progress: 85,
        description: "Met HTML en CSS kan ik zelf duidelijke en responsive websites maken die ook goed werken op een telefoon.",
    },
    {
        name: "JavaScript",
        level: "Veel gebruikt",
        progress: 60,
        description: "Ik gebruik JavaScript om websites interactief te maken en om gegevens uit een API op te halen. Hier wil ik nog beter in worden.",
    },
    {
        name: "React",
        level: "Veel gebruikt",
        progress: 85,
        description: "Met React maak ik onderdelen die ik opnieuw kan gebruiken. Ik heb React gebruikt voor mijn portfolio en mijn Pokémon-project.",
    },
    {
        name: "Bootstrap",
        level: "Zelfstandig",
        progress: 90,
        description: "Bootstrap helpt mij om sneller duidelijke en responsive layouts te bouwen, vooral bij grotere pagina's en componenten.",
    },
    {
        name: "SCSS",
        level: "Zelfstandig",
        progress: 65,
        description: "Met SCSS geef ik een website mijn eigen stijl en houd ik grotere stylesheets overzichtelijker.",
    },
    {
        name: "Figma",
        level: "Zelfstandig",
        progress: 80,
        description: "In Figma maak ik eerst een ontwerp van mijn website. Zo weet ik beter hoe alles eruit moet zien voordat ik ga coderen.",
    },
    {
        name: "Vue & Tailwind",
        level: "Aan het leren",
        progress: 40,
        description: "Ik ken de basis van Vue en Tailwind. Ik ben hier nog mee aan het oefenen en wil er later meer projecten mee maken.",
    },
];

const backendSkills = [
    {
        name: "MySQL",
        level: "Basiservaring",
        progress: 75,
        description: "Met MySQL kan ik gegevens opslaan, opvragen, aanpassen en verwijderen. Ik heb dit gebruikt bij verschillende schoolopdrachten.",
    },
    {
        name: "PHP",
        level: "Basiservaring",
        progress: 65,
        description: "Ik heb PHP gebruikt voor schoolopdrachten. Ik ken de basis en wil nog meer leren over PHP en databases.",
    },
    {
        name: "Git & GitHub",
        level: "Veel gebruikt",
        progress: 70,
        description: "Met Git en GitHub houd ik mijn code en veranderingen bij. Zo kan ik veilig werken en oudere versies terugvinden.",
    },
];

export default function OverMij() {
    const [activeCategory, setActiveCategory] = useState("frontend");
    const skills = activeCategory === "frontend" ? frontendSkills : backendSkills;

    return (
<main>
    <section className="container about-section py-5">
        <div className="row g-5">
            <div className="col-lg-5">
                <p className="section-label hero-animate hero-delay-1">Over mij</p>
                <h1 className="display-5 fw-bold mb-4 hero-animate hero-delay-2">Ik ben leergierig en vind het leuk om websites en applicaties te bouwen.</h1>
                <p className="hero-animate hero-delay-3">
                    Mijn naam is Abdulkadir Abdalla en ik woon in Breukelen. Ik volg de opleiding Software
                    Development niveau 4 aan het MBO Utrecht. Tijdens mijn opleiding heb ik veel geleerd over frontend en backend
                    development. Ik leer graag de volledige stack, maar mijn voorkeur ligt bij frontend development.
                </p>
                <p className="hero-animate hero-delay-3">
                    Ik vind het vooral leuk om websites te bouwen die er netjes uitzien en goed werken. Ik heb ervaring met HTML,
                    CSS, JavaScript, PHP, databases en WordPress. Ook wil ik mezelf graag verder ontwikkelen in tools en systemen
                    zoals Shopify, API-koppelingen en moderne frameworks.
                </p>
                <p className="hero-animate hero-delay-3">
                    Ik ben iemand die graag nieuwe dingen leert en problemen eerst zelf probeert op te lossen. Als ik ergens niet
                    uitkom, vraag ik op tijd om hulp en sta ik open voor feedback. Ik neem mijn werk serieus en wil tijdens mijn
                    stage zoveel mogelijk leren in de praktijk.
                </p>
                <p className="mb-0 hero-animate hero-delay-3">
                    Ik spreek Nederlands, Engels en Somalisch. Later wil ik graag als software developer werken en steeds betere
                    en grotere projecten maken.
                </p>
            </div>

            <div className="col-lg-7 hero-animate hero-delay-3">
                <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
                    <div>
                        <p className="section-label">Mijn gereedschap</p>
                        <h2 className="h1 mb-0">Wat ik kan</h2>
                    </div>
                    <div
                        className="skill-tabs"
                        role="group"
                        aria-label="Kies een categorie vaardigheden"
                        data-active={activeCategory}
                    >
                        <button
                            type="button"
                            className={activeCategory === "frontend" ? "active" : ""}
                            onClick={() => setActiveCategory("frontend")}
                            aria-pressed={activeCategory === "frontend"}
                        >
                            Frontend
                        </button>
                        <button
                            type="button"
                            className={activeCategory === "backend" ? "active" : ""}
                            onClick={() => setActiveCategory("backend")}
                            aria-pressed={activeCategory === "backend"}
                        >
                            Backend
                        </button>
                    </div>
                </div>

                <div className="skill-grid">
                    {skills.map((skill) => (
                        <Progressbar
                            key={skill.name}
                            Name={skill.name}
                            level={skill.level}
                            progress={skill.progress}
                            description={skill.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    </section>
</main>
    );
}
