# Graph Report - thema1  (2026-06-13)

## Corpus Check
- 29 files · ~32,105 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 63 nodes · 66 edges · 7 communities (6 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e8fc9089`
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

## God Nodes (most connected - your core abstractions)
1. `scripts` - 5 edges
2. `PokemonNav()` - 5 edges
3. `Portfolio Abdulkadir Abdalla` - 4 edges
4. `Home()` - 2 edges
5. `Projecten()` - 2 edges
6. `Rijschool()` - 2 edges
7. `NotFound()` - 2 edges
8. `private` - 1 edges
9. `dev` - 1 edges
10. `build` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (7 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.19
Nodes (8): Home(), NotFound(), Projecten(), initialAssignments, initialVehicles, instructors, Rijschool(), vehicleTypes

### Community 1 - "Community 1"
Cohesion: 0.33
Nodes (5): buildCommand, framework, outputDirectory, rewrites, $schema

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (4): Controleren, Deployen op Vercel, Lokaal starten, Portfolio Abdulkadir Abdalla

### Community 4 - "Community 4"
Cohesion: 0.18
Nodes (11): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, sass-embedded, @types/react (+3 more)

### Community 5 - "Community 5"
Cohesion: 0.20
Nodes (9): name, private, scripts, build, dev, lint, preview, type (+1 more)

### Community 6 - "Community 6"
Cohesion: 0.29
Nodes (7): dependencies, bootstrap, bootstrap-icons, react, react-dom, react-router-dom, @vercel/speed-insights

## Knowledge Gaps
- **36 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Community 4` to `Community 5`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Community 6` to `Community 5`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._