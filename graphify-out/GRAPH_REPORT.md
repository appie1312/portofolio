# Graph Report - thema1  (2026-06-12)

## Corpus Check
- 28 files · ~31,034 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 27 nodes · 29 edges · 4 communities (2 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1244e0ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]

## God Nodes (most connected - your core abstractions)
1. `PokemonNav()` - 5 edges
2. `Portfolio Abdulkadir Abdalla` - 4 edges
3. `NotFound()` - 2 edges
4. `Projecten()` - 2 edges
5. `Lokaal starten` - 1 edges
6. `Controleren` - 1 edges
7. `Deployen op Vercel` - 1 edges
8. `$schema` - 1 edges
9. `framework` - 1 edges
10. `buildCommand` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (4 total, 2 thin omitted)

### Community 1 - "Community 1"
Cohesion: 0.33
Nodes (5): buildCommand, framework, outputDirectory, rewrites, $schema

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (4): Controleren, Deployen op Vercel, Lokaal starten, Portfolio Abdulkadir Abdalla

## Knowledge Gaps
- **8 isolated node(s):** `Lokaal starten`, `Controleren`, `Deployen op Vercel`, `$schema`, `framework` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `Lokaal starten`, `Controleren`, `Deployen op Vercel` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._