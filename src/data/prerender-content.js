export const prerenderContent = {
    "/": {
        heading: "Abdulkadir Abdalla",
        intro: "Software development student uit Breukelen met een voorkeur voor frontend development, React, JavaScript en API-koppelingen.",
        links: [
            { href: "/over-mij", label: "Over mij" },
            { href: "/projecten", label: "Bekijk mijn projecten" },
        ],
    },
    "/over-mij": {
        heading: "Over Abdulkadir Abdalla",
        intro: "Ik volg de opleiding Software Development niveau 4 aan MBO Utrecht en ontwikkel mij in frontend, backend en gebruiksvriendelijke webapplicaties.",
        links: [
            { href: "/", label: "Home" },
            { href: "/projecten", label: "Mijn projecten" },
        ],
    },
    "/projecten": {
        heading: "Softwareprojecten van Abdulkadir",
        intro: "Bekijk projecten waarin ik werk met React, JavaScript, REST API's, PHP, Laravel en MySQL.",
        links: [
            { href: "/projecten/pokemon", label: "Pokemon API-project" },
            { href: "/projecten/rijschool", label: "Autorijschool Rijvaardig" },
        ],
    },
    "/projecten/pokemon": {
        heading: "Pokemon Team Builder",
        intro: "Een interactief React-project voor het bekijken van Pokemon en het samenstellen van teams met gegevens uit de PokeAPI.",
        links: [
            { href: "/projecten/list", label: "Bekijk de Pokemonlijst" },
            { href: "/projecten/teams", label: "Bekijk Pokemon-teams" },
            { href: "/projecten", label: "Terug naar projecten" },
        ],
    },
    "/projecten/list": {
        heading: "Pokemonlijst",
        intro: "Een overzicht van Pokemon in een React-app die gegevens rechtstreeks uit de PokeAPI ophaalt.",
        links: [
            { href: "/projecten/teams", label: "Mijn Pokemon-teams" },
            { href: "/projecten/pokemon", label: "Over het Pokemon-project" },
        ],
    },
    "/projecten/teams": {
        heading: "Pokemon-teams samenstellen",
        intro: "Maak en beheer eigen Pokemon-teams in deze interactieve React-demo.",
        links: [
            { href: "/projecten/list", label: "Kies Pokemon" },
            { href: "/projecten/pokemon", label: "Over het Pokemon-project" },
        ],
    },
    "/projecten/rijschool": {
        heading: "Autorijschool Rijvaardig",
        intro: "Een beheeromgeving voor instructeurs, lesvoertuigen en voertuigtoewijzingen, ontwikkeld met Laravel, PHP en MySQL.",
        links: [
            { href: "/projecten", label: "Terug naar projecten" },
            { href: "/over-mij", label: "Meer over mij" },
        ],
    },
    "/privacy": {
        heading: "Privacyverklaring",
        intro: "Lees hoe deze portfolio-website omgaat met technische gegevens, Vercel Speed Insights, PokéAPI, lokale browseropslag en e-mailcontact.",
        links: [
            { href: "/", label: "Terug naar home" },
            { href: "mailto:abdulkadirabdalla1312@gmail.com", label: "Contact via e-mail" },
        ],
    },
};
