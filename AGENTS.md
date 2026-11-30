# AGENTS.md — pomodoro-timer

This file provides essential information for agentic coding agents working in this repository.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When exploring codebase structure, consult  first to navigate community articles instead of raw source browsing or broad grep.
- When graphify-out/graph.json exists, run No matching nodes found. before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use  for relationships and No node matching '<concept>' found. for focused concepts/blast radius.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run Updating code graph in . (no LLM needed)...
[graphify watch] 15 file(s) not classified (no supported extension or shebang), skipped: .dockerignore, .env.postgresql.example, .env.production.example, .env.staging.example, .gitattributes, .gitignore (+9 more)
[graphify watch] Incremental: re-extracting 1 of 629 scanned files that changed since the last build.
  AST cache: 0/1 files served from cache (0%); 1 to extract
[graphify watch] No code-graph topology changes detected; outputs left untouched.
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
Wiki: 176 articles written to graphify-out/wiki/
  graphify-out/wiki/index.md  ->  agent entry point to keep the graph and wiki current (AST-only, no API cost).
