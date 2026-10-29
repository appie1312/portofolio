import test from "node:test";
import assert from "node:assert/strict";
import { getSeo, normalizePathname, pageSeo } from "../src/data/seo.js";
import { prerenderContent } from "../src/data/prerender-content.js";

test("SEO geeft iedere openbare route indexeerbare metadata", () => {
    for (const route of ["/", "/over-mij", "/projecten", "/privacy"]) {
        assert.equal(getSeo(route).index, true);
        assert.ok(getSeo(route).title);
        assert.ok(getSeo(route).description);
    }
});

test("trailing slashes gebruiken dezelfde SEO-route", () => {
    assert.equal(normalizePathname("/over-mij/"), "/over-mij");
    assert.equal(getSeo("/projecten/").index, true);
});

test("sitemap en SEO-config bevatten dezelfde routes", async () => {
    const { readFile } = await import("node:fs/promises");
    const sitemap = await readFile("public/sitemap.xml", "utf8");
    for (const route of Object.keys(pageSeo)) {
        const suffix = route === "/" ? "/" : route;
        assert.match(sitemap, new RegExp(`abdulkadirabdalla\\.nl${suffix.replaceAll("/", "\\/")}<`));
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
