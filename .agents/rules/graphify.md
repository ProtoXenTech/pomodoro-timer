---
trigger: always_on
description: Consult the graphify knowledge graph at graphify-out/ for codebase and architecture questions.
---

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- **Architecture Navigation**: Always check `graphify-out/wiki/index.md` first to locate the responsible community and read its summary markdown before broad grep or reading source files.
- **Trace Dependencies & Relationships**: Run `graphify path "<Source>" "<Target>" --undirected` (CLI) or `shortest_path` (MCP) to trace exact import and call chains.
- **Blast Radius & God Nodes**: Run `graphify explain "<Module/Function>"` (CLI) or `get_node` (MCP) before modifying core or shared files to inspect degree of coupling, callers, and callees.
- **Natural Language Graph Queries**: Run `graphify query "<Question>" --budget 1000` (CLI) or `query_graph` (MCP) for focused contextual subgraphs.
- **Zero-Drift Maintenance**: Run `graphify update . && graphify export wiki` after code changes (AST-only, no API cost).
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context.
