export const siteUrl = "https://portfolio-abdulkadir.vercel.app";

export const pageSeo = {
    "/": {
        title: "Abdulkadir Abdalla | Software Developer",
        description: "Portfolio van Abdulkadir Abdalla, software development student uit Breukelen. Bekijk mijn projecten en ervaring met React, JavaScript, Node.js en webdevelopment.",
    },
    "/over-mij": {
        title: "Over Abdulkadir | Software Developer",
        description: "Lees meer over Abdulkadir Abdalla, zijn opleiding, vaardigheden en ontwikkeling als software developer.",
    },
    "/projecten": {
        title: "Projecten van Abdulkadir Abdalla",
        description: "Bekijk de softwareprojecten van Abdulkadir Abdalla, gebouwd met onder andere React, JavaScript en API's.",
    },
    "/projecten/pokemon": {
        title: "Pokémon Team Builder | React-project",
        description: "Een interactief React-project waarin je Pokémon bekijkt en een eigen team samenstelt met data uit de PokéAPI.",
    },
    "/projecten/list": {
        title: "Pokémonlijst | React-project",
        description: "Bekijk een overzicht van Pokémon in deze React- en PokéAPI-demo van Abdulkadir Abdalla.",
    },
    "/projecten/teams": {
        title: "Pokémon Team Builder | React-project",
        description: "Maak en beheer Pokémon-teams in deze interactieve React-demo van Abdulkadir Abdalla.",
    },
    "/projecten/rijschool": {
        title: "Autorijschool Rijvaardig | React-project",
        description: "Een React-demo voor het beheren van rijschoolinstructeurs, lesvoertuigen en voertuigtoewijzingen.",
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
            title: "Pokémon detail | React-project",
            description: "Bekijk Pokémon-details in deze React- en PokéAPI-demo van Abdulkadir Abdalla.",
            canonicalPath: "/projecten/list",
            index: false,
        };
    }

    return {
        title: "Pagina niet gevonden | Abdulkadir Abdalla",
        description: "Deze pagina bestaat niet. Ga terug naar het portfolio van Abdulkadir Abdalla.",
        canonicalPath: normalizedPath,
        index: false,
    };
}

export function getCanonicalUrl(pathname) {
    const path = normalizePathname(pathname);
    return `${siteUrl}${path}`;
}
