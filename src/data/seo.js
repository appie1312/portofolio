export const siteUrl = "https://abdulkadirabdalla.nl";

export const pageSeo = {
    "/": {
        title: "Portfolio Abdulkadir",
        description: "Portfolio van Abdulkadir Abdalla, developer en designer uit Breukelen. Ik werk met WordPress, Claude Design en webdevelopment.",
    },
    "/over-mij": {
        title: "Over mij | Portfolio Abdulkadir",
        description: "Lees meer over Abdulkadir Abdalla, developer en designer, zijn vaardigheden en manier van werken.",
    },
    "/projecten": {
        title: "Projecten | Portfolio Abdulkadir",
        description: "Bekijk projecten van Abdulkadir Abdalla, waaronder de website voor Maarssen Telecom met React, SCSS, Bootstrap, Supabase, Vercel en TransIP.",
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

    if (pageSeo[normalizedPath]) {
        return { ...pageSeo[normalizedPath], canonicalPath: normalizedPath, index: true };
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
