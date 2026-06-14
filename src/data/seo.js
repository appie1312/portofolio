export const siteUrl = "https://portfolio-abdulkadir.vercel.app";

export const pageSeo = {
    "/": {
        title: "Portfolio Abdulkadir",
        description: "Portfolio van Abdulkadir Abdalla, software development student uit Breukelen. Bekijk mijn projecten en ervaring met React, JavaScript, Node.js en webdevelopment.",
    },
    "/over-mij": {
        title: "Over mij | Portfolio Abdulkadir",
        description: "Lees meer over Abdulkadir Abdalla, zijn opleiding, vaardigheden en ontwikkeling als software developer.",
    },
    "/projecten": {
        title: "Projecten | Portfolio Abdulkadir",
        description: "Bekijk de softwareprojecten van Abdulkadir Abdalla, gebouwd met onder andere React, JavaScript en API's.",
    },
    "/projecten/pokemon": {
        title: "Pokémon Team Builder | Portfolio Abdulkadir",
        description: "Een interactief React-project waarin je Pokémon bekijkt en een eigen team samenstelt met data uit de PokéAPI.",
    },
    "/projecten/list": {
        title: "Pokémonlijst | Portfolio Abdulkadir",
        description: "Bekijk een overzicht van Pokémon in deze React- en PokéAPI-demo van Abdulkadir Abdalla.",
    },
    "/projecten/teams": {
        title: "Pokémon Teams | Portfolio Abdulkadir",
        description: "Maak en beheer Pokémon-teams in deze interactieve React-demo van Abdulkadir Abdalla.",
    },
    "/projecten/rijschool": {
        title: "Autorijschool Rijvaardig | Portfolio Abdulkadir",
        description: "Een React-demo voor het beheren van rijschoolinstructeurs, lesvoertuigen en voertuigtoewijzingen.",
    },
    "/privacy": {
        title: "Privacyverklaring | Portfolio Abdulkadir",
        description: "Lees hoe de portfolio-website van Abdulkadir Abdalla omgaat met technische gegevens, lokale opslag en externe diensten.",
    },
};

export function normalizePathname(pathname) {
    if (!pathname || pathname === "/") return "/";
    return `/${pathname.split("/").filter(Boolean).join("/")}`;
}

export function getSeo(pathname) {
    const normalizedPath = normalizePathname(pathname);
    const isPokemonDetail = normalizedPath.startsWith("/projecten/list/");

    if (pageSeo[normalizedPath]) {
        return { ...pageSeo[normalizedPath], canonicalPath: normalizedPath, index: true };
    }

    if (isPokemonDetail) {
        return {
            title: "Pokémon detail | Portfolio Abdulkadir",
            description: "Bekijk Pokémon-details in deze React- en PokéAPI-demo van Abdulkadir Abdalla.",
            canonicalPath: "/projecten/list",
            index: false,
        };
    }

    return {
        title: "Pagina niet gevonden | Portfolio Abdulkadir",
        description: "Deze pagina bestaat niet. Ga terug naar het portfolio van Abdulkadir Abdalla.",
        canonicalPath: normalizedPath,
        index: false,
    };
}

export function getCanonicalUrl(pathname) {
    const path = normalizePathname(pathname);
    return `${siteUrl}${path}`;
}
