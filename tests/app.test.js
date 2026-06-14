import test from "node:test";
import assert from "node:assert/strict";
import { getSeo, normalizePathname, pageSeo } from "../src/data/seo.js";
import { shouldHideNavbar } from "../src/utils/navbarVisibility.js";
import { createTeam, loadTeams, saveTeams, teamsStorageKey } from "../src/utils/teams.js";
import { fetchPokemon } from "../src/utils/pokemonApi.js";
import { prerenderContent } from "../src/data/prerender-content.js";

test("SEO geeft iedere openbare route indexeerbare metadata", () => {
    for (const route of ["/", "/over-mij", "/projecten", "/projecten/pokemon", "/projecten/list", "/projecten/teams", "/projecten/rijschool", "/privacy"]) {
        assert.equal(getSeo(route).index, true);
        assert.ok(getSeo(route).title);
        assert.ok(getSeo(route).description);
    }
});

test("trailing slashes gebruiken dezelfde SEO-route", () => {
    assert.equal(normalizePathname("/over-mij/"), "/over-mij");
    assert.equal(getSeo("/projecten/").index, true);
});

test("navbar verbergt omlaag en verschijnt omhoog", () => {
    assert.equal(shouldHideNavbar(120, 100), true);
    assert.equal(shouldHideNavbar(90, 100), false);
    assert.equal(shouldHideNavbar(20, 10), false);
    assert.equal(shouldHideNavbar(120, 100, true), null);
});

test("teams kunnen worden aangemaakt en opgeslagen", () => {
    const data = new Map();
    const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
    const teams = createTeam([], " Frontend favorieten ");
    saveTeams(teams, storage);
    assert.equal(data.has(teamsStorageKey), true);
    assert.equal(loadTeams(storage)[0].name, "Frontend favorieten");
});

test("oude teamdata wordt veilig gemigreerd", () => {
    const storage = {
        getItem: () => JSON.stringify([{ name: " Oud team ", members: [{ name: "pikachu" }, { name: "pikachu" }] }]),
    };
    const [team] = loadTeams(storage);
    assert.ok(team.id);
    assert.equal(team.name, "Oud team");
    assert.equal(team.members.length, 1);
});

test("falende browseropslag laat de app niet crashen", () => {
    const storage = { setItem: () => { throw new Error("opslag geblokkeerd"); } };
    assert.equal(saveTeams([], storage), false);
});

test("sitemap en SEO-config bevatten dezelfde routes", async () => {
    const { readFile } = await import("node:fs/promises");
    const sitemap = await readFile("public/sitemap.xml", "utf8");
    for (const route of Object.keys(pageSeo)) {
        const suffix = route === "/" ? "/" : route;
        assert.match(sitemap, new RegExp(`portfolio-abdulkadir\\.vercel\\.app${suffix.replaceAll("/", "\\/")}<`));
    }
});

test("iedere openbare route bevat statische inhoud voor crawlers", () => {
    assert.deepEqual(Object.keys(prerenderContent).sort(), Object.keys(pageSeo).sort());

    for (const content of Object.values(prerenderContent)) {
        assert.ok(content.heading);
        assert.ok(content.intro);
        assert.ok(content.links.length > 0);
    }
});

test("PokéAPI-fouten krijgen een duidelijke melding", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async () => ({ ok: false, status: 404 });

    try {
        await assert.rejects(() => fetchPokemon("bestaat-niet"), /Pokémon niet gevonden/);
    } finally {
        globalThis.fetch = originalFetch;
    }
});

test("de statische foutpagina helpt bezoekers en blijft uit Google", async () => {
    const { readFile } = await import("node:fs/promises");
    const page = await readFile("public/404.html", "utf8");
    assert.match(page, /noindex, follow/);
    assert.match(page, /href="\/"/);
    assert.match(page, /href="\/projecten"/);
});

test("de website bevat responsive media queries", async () => {
    const { readFile } = await import("node:fs/promises");
    const responsiveStyles = await readFile("src/styles/_responsive.scss", "utf8");
    assert.match(responsiveStyles, /@media\s*\(max-width:/);
});
