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
        level: "Medium",
        progress: 60,
        description: "Ik gebruik JavaScript om websites interactief te maken en om gegevens uit een API op te halen. Hier wil ik nog beter in worden.",
    },
    {
        name: "React",
        level: "Veel gebruikt",
        progress: 85,
        description: "Met React maak ik onderdelen die ik opnieuw kan gebruiken. Ik heb React gebruikt voor mijn portfolio en wil er meer projecten mee bouwen.",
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
        level: "Medium",
        progress: 40,
        description: "Ik ken de basis van Vue en Tailwind. Ik ben hier nog mee aan het oefenen en wil er later meer projecten mee maken.",
    },
];

const backendSkills = [
    {
        name: "MySQL",
        level: "Medium",
        progress: 75,
        description: "Met MySQL kan ik gegevens opslaan, opvragen, aanpassen en verwijderen. Ik heb dit gebruikt bij verschillende schoolopdrachten.",
    },
    {
        name: "PHP",
        level: "Medium",
        progress: 65,
        description: "Ik heb PHP gebruikt voor schoolopdrachten. Ik ken de basis en wil nog meer leren over PHP en databases.",
    },
    {
        name: "Git",
        level: "Veel gebruikt",
        progress: 70,
        description: "Met Git houd ik mijn code en veranderingen bij. Zo kan ik veilig werken en oudere versies terugvinden.",
    },
];

const toolSkills = [
    {
        name: "Claude Design",
        level: "Aan het leren",
        progress: 65,
        description: "Ik gebruik Claude Design om sneller ideeën voor layouts en visuele richtingen uit te werken.",
    },
    {
        name: "Claude Co-work",
        level: "Aan het leren",
        progress: 65,
        description: "Met Claude Co-work werk ik samen aan teksten, ideeën en verbeteringen voor mijn projecten.",
    },
    {
        name: "Codex",
        level: "Veel gebruikt",
        progress: 75,
        description: "Codex helpt mij om code sneller te begrijpen, aan te passen en fouten op te lossen.",
    },
    {
        name: "WordPress",
        level: "Medium",
        progress: 65,
        description: "Met WordPress kan ik websites beheren en aanpassen met thema's, plugins en content.",
    },
    {
        name: "VS Code",
        level: "Veel gebruikt",
        progress: 85,
        description: "VS Code gebruik ik als mijn vaste editor voor het schrijven, testen en organiseren van code.",
    },
    {
        name: "Figma",
        level: "Zelfstandig",
        progress: 80,
        description: "In Figma maak en bekijk ik ontwerpen voordat ik ze omzet naar werkende pagina's.",
    },
];

const skillCategories = {
    frontend: frontendSkills,
    backend: backendSkills,
    tools: toolSkills,
};

export default function OverMij() {
    const [activeCategory, setActiveCategory] = useState("frontend");
    const skills = skillCategories[activeCategory];

    return (
<main>
    <section className="container about-section py-5">
        <div className="row g-5">
            <div className="col-lg-5 hero-animate hero-delay-1">
                <p className="section-label">Over mij</p>
                <h1 className="display-5 fw-bold mb-4">Ik ontwerp en bouw websites die duidelijk, netjes en gebruiksvriendelijk zijn.</h1>
                <p>
                    Mijn naam is Abdulkadir Abdalla en ik woon in Breukelen. Ik werk als developer en designer bij
                    Social Elephant. In mijn werk combineer ik techniek met ontwerp, zodat een website niet alleen
                    werkt, maar ook logisch aanvoelt.
                </p>
                <p>
                    Bij Social Elephant werk ik veel met WordPress en Claude Design. Daarnaast gebruik ik HTML, CSS,
                    JavaScript, PHP, databases en frontend tools om websites stap voor stap beter te maken.
                </p>
                <p>
                    Ik werk graag rustig en precies. Ik probeer problemen eerst zelf goed te begrijpen, vraag hulp
                    wanneer dat nodig is en sta open voor feedback. Zo blijf ik beter worden in mijn werk.
                </p>
                <p className="mb-0">
                    Ik spreek Nederlands, Engels en Somalisch. Mijn doel is om steeds betere websites te maken en
                    verder te groeien als developer en designer.
                </p>
            </div>

            <div className="col-lg-7 hero-animate hero-delay-2">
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
                        <button
                            type="button"
                            className={activeCategory === "tools" ? "active" : ""}
                            onClick={() => setActiveCategory("tools")}
                            aria-pressed={activeCategory === "tools"}
                        >
                            Tools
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
