# Graph Report - thema1  (2026-06-13)

## Corpus Check
- 29 files · ~33,790 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 74 nodes · 78 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e6f6e39`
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

## God Nodes (most connected - your core abstractions)
1. `scripts` - 5 edges
2. `PokemonNav()` - 5 edges
3. `Portfolio Abdulkadir Abdalla` - 4 edges
4. `App()` - 2 edges
5. `Home()` - 2 edges
6. `Projecten()` - 2 edges
7. `Rijschool()` - 2 edges
8. `NotFound()` - 2 edges
9. `private` - 1 edges
10. `dev` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (8 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.14
Nodes (12): Home(), NotFound(), Projecten(), App(), List, NotFound, OverMij, Pokemon (+4 more)

### Community 1 - "Community 1"
Cohesion: 0.33
Nodes (5): buildCommand, framework, outputDirectory, rewrites, $schema

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (4): Controleren, Deployen op Vercel, Lokaal starten, Portfolio Abdulkadir Abdalla

### Community 4 - "Community 4"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, pyright, sass-embedded (+4 more)

### Community 5 - "Community 5"
Cohesion: 0.20
Nodes (9): name, private, scripts, build, dev, lint, preview, type (+1 more)

### Community 6 - "Community 6"
Cohesion: 0.29
Nodes (7): dependencies, bootstrap, bootstrap-icons, react, react-dom, react-router-dom, @vercel/speed-insights

### Community 7 - "Community 7"
Cohesion: 0.33
Nodes (5): initialAssignments, initialVehicles, instructors, Rijschool(), vehicleTypes

## Knowledge Gaps
- **45 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+40 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Community 4` to `Community 5`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Community 6` to `Community 5`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _45 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._