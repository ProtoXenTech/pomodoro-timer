# Graph Report - pomodoro-timer  (2026-11-30)

## Corpus Check
- 28 files · ~18,105 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 5, .scss 1)

## Summary
- 666 nodes · 1555 edges · 50 communities (32 shown, 18 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `88f6ef61`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PomodoroTimer.jsx
- manifest.json
- extension/popup.js
- babel-eslint@^10.1.0
- fs
- devDependencies
- Chrome Web Store — Store Listing & Metadata
- scripts
- author
- 🚀 Step-by-Step Submission Walkthrough
- generate_store_assets.py
- background.js
- 🍅 Pomodoro Timer
- AGENTS.md — pomodoro-timer
- e
- 551
- package-extension.js
- extension/manifest.json
- ko
- di
- o
- Qi
- mu
- $r
- Privacy Policy for Pomodoro Timer
- css-loader@^6.8.0
- ni
- yl
- sass@^1.97.2
- package.json
- dt
- Privacy Policy for Pomodoro Timer
- ✨ Features
- 🚀 Getting Started
- 4. Privacy Practices Tab (Copy & Paste for CWS Review)
- an
- @babel/eslint-parser@^7.28.5
- babel-loader@^9.1.0
- @babel/preset-env@^7.23.0
- @babel/preset-react@^7.22.0
- eslint-config-react@^1.1.7
- eslint-plugin-react-hooks@^4.6.2
- html-webpack-plugin
- jszip
- prettier@^3.0.0
- webpack@^5.88.0
- webpack-cli@^5.1.0

## God Nodes (most connected - your core abstractions)
1. `551()` - 231 edges
2. `o()` - 49 edges
3. `Qi()` - 41 edges
4. `ko()` - 28 edges
5. `n()` - 28 edges
6. `fs()` - 25 edges
7. `rs()` - 23 edges
8. `$r()` - 21 edges
9. `mu()` - 21 edges
10. `ss()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `t()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js
- `jr()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js
- `xs()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js
- `o()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js
- `o()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js

## Import Cycles
- None detected.

## Communities (50 total, 18 thin omitted)

### Community 0 - "PomodoroTimer.jsx"
Cohesion: 0.09
Nodes (51): react, PomodoroTimer(), sendMessage(), Popup(), clearAlarms(), completeTimer(), ensureOffscreenDocument(), getSettings() (+43 more)

### Community 1 - "manifest.json"
Cohesion: 0.08
Nodes (24): action, default_icon, default_popup, default_title, author, background, service_worker, 128 (+16 more)

### Community 2 - "extension/popup.js"
Cohesion: 0.06
Nodes (41): 26(), 287(), b(), C(), P(), T(), z(), 338() (+33 more)

### Community 4 - "fs"
Cohesion: 0.19
Nodes (22): Ai(), as(), Fi(), fs(), gs(), gt(), hi(), hs() (+14 more)

### Community 5 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, @babel/core@^7.23.0, copy-webpack-plugin@^11.0.0, eslint@^8.50.0, eslint-plugin-react@^7.37.5, sass-loader@^16.0.6, style-loader@^3.3.0, @babel/core (+5 more)

### Community 6 - "Chrome Web Store — Store Listing & Metadata"
Cohesion: 0.25
Nodes (8): 1. Product Details, 2. Detailed Description (Formatted for Web Store), 3. Visual Assets Upload Checklist, 5. Distribution Settings, Category, Chrome Web Store — Store Listing & Metadata, Extension Name (Max 45 chars), Short Description (Max 132 chars)

### Community 7 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, build:extension, format, generate:assets, graphify:check, graphify:update, graphify:wiki (+5 more)

### Community 8 - "author"
Cohesion: 0.67
Nodes (3): author, name, url

### Community 9 - "🚀 Step-by-Step Submission Walkthrough"
Cohesion: 0.18
Nodes (10): Chrome Web Store — Gold Standard Submission Guide, 📋 Prerequisites Checklist, Step 1: Open Chrome Developer Dashboard, Step 2: Upload the Extension Package, Step 3: Fill in Store Listing Details, Step 4: Complete the Privacy Practices Tab, Step 5: Distribution & Pricing, Step 6: Submit for Review (+2 more)

### Community 10 - "generate_store_assets.py"
Cohesion: 0.18
Nodes (7): generate_repo_banner(), get_font(), add_glow(), create_gradient_bg(), generate_marquee_tile(), generate_small_tile(), get_font()

### Community 11 - "background.js"
Cohesion: 0.10
Nodes (25): A(), c(), h(), i(), l(), D(), E(), f() (+17 more)

### Community 12 - "🍅 Pomodoro Timer"
Cohesion: 0.22
Nodes (9): 🛠️ Architecture & Under the Hood, 📦 Chrome Web Store Submission, ⌨️ Keyboard Shortcuts, 📄 License, 📖 Overview, 🍅 Pomodoro Timer, 🔒 Privacy & Permissions, 📂 Repository Structure (+1 more)

### Community 14 - "e"
Cohesion: 0.11
Nodes (24): c(), e(), n(), a(), r(), t(), f(), m() (+16 more)

### Community 15 - "551"
Cohesion: 0.08
Nodes (38): 551(), A(), B(), Br(), cr(), Da(), Ei(), Fa() (+30 more)

### Community 16 - "package-extension.js"
Cohesion: 0.08
Nodes (20): distDir, downloadsDir, extensionDir, fs, JSZip, packageExtension(), addFolderToZip(), path (+12 more)

### Community 17 - "extension/manifest.json"
Cohesion: 0.08
Nodes (24): action, default_icon, default_popup, default_title, author, background, service_worker, 128 (+16 more)

### Community 18 - "ko"
Cohesion: 0.20
Nodes (26): bo(), eo(), I(), Ja(), ko(), a(), c(), d() (+18 more)

### Community 19 - "di"
Cohesion: 0.19
Nodes (23): bi(), bs(), ci(), co(), di(), es(), fo(), gi() (+15 more)

### Community 20 - "o"
Cohesion: 0.13
Nodes (27): ae(), Ba(), Be(), Ce(), dr(), _e(), fr(), ft() (+19 more)

### Community 21 - "Qi"
Cohesion: 0.17
Nodes (20): au(), ca(), cs(), ds(), go(), J(), ji(), K() (+12 more)

### Community 22 - "mu"
Cohesion: 0.13
Nodes (27): bt(), bu(), du(), fe(), fu(), gu(), hu(), iu() (+19 more)

### Community 25 - "$r"
Cohesion: 0.12
Nodes (23): ar(), ee(), en(), G(), Gn(), ka(), Kn(), kr() (+15 more)

### Community 26 - "Privacy Policy for Pomodoro Timer"
Cohesion: 0.20
Nodes (7): 1. Zero Data Collection, 2. Local Storage and Sync Usage, 3. Extension Permissions & Justifications, 4. Third-Party Services, 5. Changes to This Privacy Policy, 6. Contact Us, Privacy Policy for Pomodoro Timer

### Community 28 - "ni"
Cohesion: 0.38
Nodes (10): Ao(), Ho(), ii(), li(), Ma(), ni(), Oa(), Oo() (+2 more)

### Community 29 - "yl"
Cohesion: 0.23
Nodes (13): Al(), bl(), Cl(), Dl(), El(), Fl(), hl(), Ll() (+5 more)

### Community 31 - "package.json"
Cohesion: 0.17
Nodes (12): dependencies, react@^18.2.0, react-dom@^18.2.0, description, homepage, keywords, license, main (+4 more)

### Community 32 - "dt"
Cohesion: 0.24
Nodes (10): At(), t(), dt(), It(), jt(), Qt(), Ut(), vt() (+2 more)

### Community 34 - "Privacy Policy for Pomodoro Timer"
Cohesion: 0.25
Nodes (7): 1. Zero Data Collection, 2. Local Storage and Sync Usage, 3. Extension Permissions & Justifications, 4. Third-Party Services, 5. Changes to This Privacy Policy, 6. Contact Us, Privacy Policy for Pomodoro Timer

### Community 35 - "✨ Features"
Cohesion: 0.33
Nodes (6): ✨ Features, 🎨 High-Contrast Light & Dark Themes, ⏱️ Interactive Circular Dial, 🏷️ Live Toolbar Badge Countdown, ⚡ One-Click Quick Presets & Custom Durations, 🔔 Synthesized Web Audio Chimes

### Community 37 - "🚀 Getting Started"
Cohesion: 0.40
Nodes (5): Development Mode, 🚀 Getting Started, Installation & Build, Load Unpacked in Chrome, Prerequisites

### Community 38 - "4. Privacy Practices Tab (Copy & Paste for CWS Review)"
Cohesion: 0.40
Nodes (5): 4. Privacy Practices Tab (Copy & Paste for CWS Review), Data Usage Declarations (Checkboxes), Permission Justifications, Privacy Policy URL, Single Purpose Description

### Community 39 - "an"
Cohesion: 0.67
Nodes (3): an(), t(), nn()

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `551()` connect `551` to `dt`, `extension/popup.js`, `fs`, `an`, `ko`, `di`, `o`, `Qi`, `mu`, `$r`, `ni`, `yl`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **Are the 26 inferred relationships involving `551()` (e.g. with `Al()` and `bl()`) actually correct?**
  _`551()` has 26 INFERRED edges - model-reasoned connections that need verification._
- **Should `PomodoroTimer.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08926553672316384 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PomodoroTimer.jsx` to `package.json`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `o()` (e.g. with `ft()` and `I()`) actually correct?**
  _`o()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `manifest.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `e()` connect `e` to `dt`, `extension/popup.js`, `mu`, `551`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._