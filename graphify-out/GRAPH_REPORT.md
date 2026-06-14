# Graph Report - thema1  (2026-06-14)

## Corpus Check
- 38 files · ~30,687 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 150 nodes · 195 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2e4e1d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]

## God Nodes (most connected - your core abstractions)
1. `What You Must Do When Invoked` - 11 edges
2. `/graphify` - 10 edges
3. `graphify reference: extra exports and benchmark` - 8 edges
4. `normalizePathname()` - 6 edges
5. `scripts` - 6 edges
6. `fetchPokemonList()` - 6 edges
7. `App()` - 5 edges
8. `getSeo()` - 5 edges
9. `getCanonicalUrl()` - 5 edges
10. `fetchPokemon()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `PokemonDetail()` --calls--> `fetchPokemon()`  [EXTRACTED]
  src/components/PokemonDetail.jsx → src/utils/pokemonApi.js
- `PokemonList()` --calls--> `fetchPokemonList()`  [EXTRACTED]
  src/components/PokemonList.jsx → src/utils/pokemonApi.js
- `App()` --calls--> `getCanonicalUrl()`  [EXTRACTED]
  src/App.jsx → src/data/seo.js
- `App()` --calls--> `getSeo()`  [EXTRACTED]
  src/App.jsx → src/data/seo.js
- `App()` --calls--> `normalizePathname()`  [EXTRACTED]
  src/App.jsx → src/data/seo.js

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (20): Footer(), quickLinks, socialLinks, Home(), NotFound(), Projecten(), initialAssignments, initialVehicles (+12 more)

### Community 1 - "Community 1"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, outputDirectory, rewrites, $schema, trailingSlash

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (4): Controleren, Deployen op Vercel, Lokaal starten, Portfolio Abdulkadir Abdalla

### Community 3 - "Community 3"
Cohesion: 0.21
Nodes (12): PokemonDetail(), PokemonList(), PokemonNav(), List(), fetchPokemon(), fetchPokemonList(), requestPokemon(), createId() (+4 more)

### Community 4 - "Community 4"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, pyright, sass-embedded (+4 more)

### Community 5 - "Community 5"
Cohesion: 0.11
Nodes (17): dependencies, bootstrap, bootstrap-icons, react, react-dom, react-router-dom, @vercel/speed-insights, name (+9 more)

### Community 6 - "Community 6"
Cohesion: 0.26
Nodes (9): prerenderContent, getCanonicalUrl(), getSeo(), normalizePathname(), pageSeo, escapeHtml(), renderStaticContent(), App() (+1 more)

### Community 7 - "Community 7"
Cohesion: 0.14
Nodes (14): Part A - Structural extraction for code files, Part B - Semantic extraction (parallel subagents), Part C - Merge AST + semantic into final extraction, Step 0 - GitHub repos and multi-path merge (only if a URL or several paths), Step 1 - Ensure graphify is installed, Step 2.5 - Video and audio (only if video files detected), Step 2 - Detect files, Step 3 - Extract entities and relationships (+6 more)

### Community 8 - "Community 8"
Cohesion: 0.20
Nodes (9): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Usage (+1 more)

### Community 9 - "Community 9"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 11 - "Community 11"
Cohesion: 0.50
Nodes (3): Navbar(), navigationItems, shouldHideNavbar()

## Knowledge Gaps
- **82 isolated node(s):** `OverMij`, `Projecten`, `Pokemon`, `List`, `Teams` (+77 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `normalizePathname()` connect `Community 6` to `Community 0`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Community 4` to `Community 5`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `getSeo()` connect `Community 6` to `Community 0`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **What connects `OverMij`, `Projecten`, `Pokemon` to the rest of the system?**
  _82 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.08465608465608465 - nodes in this community are weakly interconnected._
- **Should `Community 5` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `Community 7` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._