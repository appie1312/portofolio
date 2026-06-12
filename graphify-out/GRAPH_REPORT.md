# Graph Report - thema1  (2026-06-12)

## Corpus Check
- 29 files · ~32,095 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 33 nodes · 36 edges · 5 communities (3 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cce70275`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]

## God Nodes (most connected - your core abstractions)
1. `PokemonNav()` - 5 edges
2. `Portfolio Abdulkadir Abdalla` - 4 edges
3. `Projecten()` - 2 edges
4. `Rijschool()` - 2 edges
5. `NotFound()` - 2 edges
6. `Lokaal starten` - 1 edges
7. `Controleren` - 1 edges
8. `Deployen op Vercel` - 1 edges
9. `instructors` - 1 edges
10. `vehicleTypes` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (5 total, 2 thin omitted)

### Community 1 - "Community 1"
Cohesion: 0.33
Nodes (5): buildCommand, framework, outputDirectory, rewrites, $schema

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (4): Controleren, Deployen op Vercel, Lokaal starten, Portfolio Abdulkadir Abdalla

### Community 4 - "Community 4"
Cohesion: 0.33
Nodes (5): initialAssignments, initialVehicles, instructors, Rijschool(), vehicleTypes

## Knowledge Gaps
- **12 isolated node(s):** `Lokaal starten`, `Controleren`, `Deployen op Vercel`, `instructors`, `vehicleTypes` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `Lokaal starten`, `Controleren`, `Deployen op Vercel` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._