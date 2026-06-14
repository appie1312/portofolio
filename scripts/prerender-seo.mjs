import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pageSeo, getCanonicalUrl } from "../src/data/seo.js";
import { prerenderContent } from "../src/data/prerender-content.js";

const template = await readFile("dist/index.html", "utf8");

function replaceMeta(html, selector, value) {
    const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escapedValue = value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    const pattern = new RegExp(`<meta\\s+${escapedSelector}\\s+content="[^"]*"\\s*/?>`, "m");
    return html.replace(pattern, `<meta ${selector} content="${escapedValue}" />`);
}

function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

function renderStaticContent(route) {
    const content = prerenderContent[route];
    if (!content) throw new Error(`Geen prerender-inhoud ingesteld voor ${route}`);

    const links = content.links
        .map(({ href, label }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`)
        .join("");

    return `<main data-prerendered-content><h1>${escapeHtml(content.heading)}</h1><p>${escapeHtml(content.intro)}</p><nav aria-label="Belangrijke pagina's"><ul>${links}</ul></nav></main>`;
}

for (const [route, seo] of Object.entries(pageSeo)) {
    const canonical = getCanonicalUrl(route);
    let html = template.replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`);
    html = replaceMeta(html, 'name="description"', seo.description);
    html = replaceMeta(html, 'property="og:title"', seo.title);
    html = replaceMeta(html, 'property="og:description"', seo.description);
    html = replaceMeta(html, 'property="og:url"', canonical);
    html = replaceMeta(html, 'name="twitter:title"', seo.title);
    html = replaceMeta(html, 'name="twitter:description"', seo.description);
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
    html = html.replace('<div id="root"></div>', `<div id="root">${renderStaticContent(route)}</div>`);

    const output = route === "/" ? "dist/index.html" : join("dist", route.slice(1), "index.html");
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html);
}
