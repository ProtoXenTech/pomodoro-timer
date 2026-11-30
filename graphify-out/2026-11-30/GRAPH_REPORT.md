# Graph Report - pomodoro-timer  (2026-11-30)

## Corpus Check
- 28 files · ~17,935 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 5, .scss 1)

## Summary
- 670 nodes · 1576 edges · 56 communities (37 shown, 19 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 142 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2a0aab0a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PomodoroTimer.jsx
- manifest.json
- extension/popup.js
- dependencies
- ds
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
- yl
- go
- Hr
- Qi
- gu
- nr
- Privacy Policy for Pomodoro Timer
- ws
- ni
- fl
- ks
- package.json
- dt
- l
- Privacy Policy for Pomodoro Timer
- ✨ Features
- yu
- 🚀 Getting Started
- 4. Privacy Practices Tab (Copy & Paste for CWS Review)
- an
- @babel/eslint-parser@^7.28.5
- babel-loader@^9.1.0
- @babel/preset-env@^7.23.0
- @babel/preset-react@^7.22.0
- copy-webpack-plugin
- eslint-config-react@^1.1.7
- eslint-plugin-react@^7.37.5
- eslint-plugin-react-hooks@^4.6.2
- html-webpack-plugin
- jszip
- prettier@^3.0.0
- sass-loader@^16.0.6
- style-loader@^3.3.0
- webpack@^5.88.0
- webpack-cli@^5.1.0

## God Nodes (most connected - your core abstractions)
1. `551()` - 235 edges
2. `l()` - 49 edges
3. `Qi()` - 43 edges
4. `yl()` - 29 edges
5. `n()` - 29 edges
6. `ds()` - 24 edges
7. `Hr()` - 21 edges
8. `gu()` - 21 edges
9. `ts()` - 21 edges
10. `rs()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `s()` --indirect_call--> `e()`  [INFERRED]
  extension/background.js → extension/offscreen.js
- `f()` --indirect_call--> `e()`  [INFERRED]
  extension/background.js → extension/offscreen.js
- `t()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js
- `jr()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js
- `xs()` --indirect_call--> `e()`  [INFERRED]
  extension/popup.js → extension/offscreen.js

## Import Cycles
- None detected.

## Communities (56 total, 19 thin omitted)

### Community 0 - "PomodoroTimer.jsx"
Cohesion: 0.09
Nodes (51): react, PomodoroTimer(), sendMessage(), Popup(), clearAlarms(), completeTimer(), ensureOffscreenDocument(), getSettings() (+43 more)

### Community 1 - "manifest.json"
Cohesion: 0.08
Nodes (24): action, default_icon, default_popup, default_title, author, background, service_worker, 128 (+16 more)

### Community 2 - "extension/popup.js"
Cohesion: 0.06
Nodes (41): 26(), 287(), C(), P(), T(), v(), z(), 338() (+33 more)

### Community 3 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react@^18.2.0, react-dom@^18.2.0, react-dom

### Community 4 - "ds"
Cohesion: 0.10
Nodes (52): Ai(), Al(), as(), bs(), ci(), cs(), Di(), ds() (+44 more)

### Community 5 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @babel/core@^7.23.0, babel-eslint@^10.1.0, css-loader@^6.8.0, eslint@^8.50.0, sass@^1.97.2, @babel/core, babel-eslint (+3 more)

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
Cohesion: 0.11
Nodes (26): a(), c(), a(), c(), D(), E(), f(), a() (+18 more)

### Community 12 - "🍅 Pomodoro Timer"
Cohesion: 0.22
Nodes (9): 🛠️ Architecture & Under the Hood, 📦 Chrome Web Store Submission, ⌨️ Keyboard Shortcuts, 📄 License, 📖 Overview, 🍅 Pomodoro Timer, 🔒 Privacy & Permissions, 📂 Repository Structure (+1 more)

### Community 14 - "e"
Cohesion: 0.11
Nodes (24): c(), e(), n(), a(), r(), t(), f(), m() (+16 more)

### Community 15 - "551"
Cohesion: 0.10
Nodes (21): 551(), b(), Br(), cr(), de(), Gl(), hu(), ie() (+13 more)

### Community 16 - "package-extension.js"
Cohesion: 0.08
Nodes (20): distDir, downloadsDir, extensionDir, fs, JSZip, packageExtension(), addFolderToZip(), path (+12 more)

### Community 17 - "extension/manifest.json"
Cohesion: 0.08
Nodes (24): action, default_icon, default_popup, default_title, author, background, service_worker, 128 (+16 more)

### Community 18 - "yl"
Cohesion: 0.24
Nodes (23): F(), hl(), vl(), yl(), a(), c(), d(), f() (+15 more)

### Community 19 - "go"
Cohesion: 0.14
Nodes (23): Ao(), bo(), Co(), Do(), eo(), Fo(), go(), Io() (+15 more)

### Community 20 - "Hr"
Cohesion: 0.16
Nodes (21): ba(), be(), _e(), en(), ge(), Gr(), he(), Hn() (+13 more)

### Community 21 - "Qi"
Cohesion: 0.17
Nodes (17): ae(), ca(), Ce(), H(), hi(), J(), K(), Kl() (+9 more)

### Community 22 - "gu"
Cohesion: 0.18
Nodes (15): bt(), t(), du(), fu(), gu(), ku(), La(), mu() (+7 more)

### Community 25 - "nr"
Cohesion: 0.20
Nodes (12): ar(), Gn(), Ir(), ka(), lr(), nr(), or(), Q() (+4 more)

### Community 26 - "Privacy Policy for Pomodoro Timer"
Cohesion: 0.20
Nodes (7): 1. Zero Data Collection, 2. Local Storage and Sync Usage, 3. Extension Permissions & Justifications, 4. Third-Party Services, 5. Changes to This Privacy Policy, 6. Contact Us, Privacy Policy for Pomodoro Timer

### Community 27 - "ws"
Cohesion: 0.25
Nodes (9): A(), au(), Da(), Ei(), hs(), tu(), u(), V() (+1 more)

### Community 28 - "ni"
Cohesion: 0.44
Nodes (9): Bi(), bl(), Ma(), ni(), Oa(), oi(), ri(), tl() (+1 more)

### Community 29 - "fl"
Cohesion: 0.33
Nodes (9): cl(), dl(), fl(), il(), na(), ol(), sa(), sl() (+1 more)

### Community 30 - "ks"
Cohesion: 0.31
Nodes (9): dr(), ee(), fr(), g(), kr(), ks(), mr(), pr() (+1 more)

### Community 31 - "package.json"
Cohesion: 0.22
Nodes (8): description, homepage, keywords, license, main, name, publisher, version

### Community 32 - "dt"
Cohesion: 0.36
Nodes (8): At(), dt(), ft(), jt(), Qt(), Ut(), Wt(), ya()

### Community 33 - "l"
Cohesion: 0.29
Nodes (8): Fa(), ia(), l(), mo(), re(), wo(), Xr(), Zr()

### Community 34 - "Privacy Policy for Pomodoro Timer"
Cohesion: 0.25
Nodes (7): 1. Zero Data Collection, 2. Local Storage and Sync Usage, 3. Extension Permissions & Justifications, 4. Third-Party Services, 5. Changes to This Privacy Policy, 6. Contact Us, Privacy Policy for Pomodoro Timer

### Community 35 - "✨ Features"
Cohesion: 0.33
Nodes (6): ✨ Features, 🎨 High-Contrast Light & Dark Themes, ⏱️ Interactive Circular Dial, 🏷️ Live Toolbar Badge Countdown, ⚡ One-Click Quick Presets & Custom Durations, 🔔 Synthesized Web Audio Chimes

### Community 36 - "yu"
Cohesion: 0.60
Nodes (5): bu(), nu(), ru(), wu(), yu()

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
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `551()` connect `551` to `dt`, `l`, `extension/popup.js`, `ds`, `yu`, `an`, `yl`, `go`, `Hr`, `Qi`, `gu`, `nr`, `ws`, `ni`, `fl`, `ks`?**
  _High betweenness centrality (0.237) - this node is a cross-community bridge._
- **Are the 23 inferred relationships involving `551()` (e.g. with `Ao()` and `b()`) actually correct?**
  _`551()` has 23 INFERRED edges - model-reasoned connections that need verification._
- **Should `PomodoroTimer.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08926553672316384 - nodes in this community are weakly interconnected._
- **Why does `e()` connect `e` to `extension/popup.js`, `ds`, `background.js`, `551`, `gu`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `l()` (e.g. with `_i()` and `mr()`) actually correct?**
  _`l()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `manifest.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `xs()` connect `ds` to `extension/popup.js`, `e`, `551`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._