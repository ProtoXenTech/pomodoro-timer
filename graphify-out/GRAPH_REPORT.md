# Graph Report - pomodoro-timer  (2026-11-30)

## Corpus Check
- 20 files · ~11,783 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 5, .scss 1)

## Summary
- 229 nodes · 352 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a894ee61`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PomodoroTimer.jsx
- manifest.json
- index.js
- react
- package.json
- Chrome Web Store — Store Listing & Metadata
- scripts
- author
- 🚀 Step-by-Step Submission Walkthrough
- generate_store_assets.py
- 🍅 Pomodoro Timer
- AGENTS.md — pomodoro-timer

## God Nodes (most connected - your core abstractions)
1. `PomodoroTimer()` - 16 edges
2. `scripts` - 11 edges
3. `🍅 Pomodoro Timer` - 10 edges
4. `updateBadge()` - 10 edges
5. `playSound()` - 8 edges
6. `completeTimer()` - 8 edges
7. `getRemainingSeconds()` - 8 edges
8. `clearAlarms()` - 7 edges
9. `getState()` - 7 edges
10. `initializeTimer()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `PomodoroTimer()` --calls--> `getRemainingSeconds()`  [EXTRACTED]
  src/components/PomodoroTimer/PomodoroTimer.jsx → src/utils/timerUtils.js
- `Popup()` --calls--> `PomodoroTimer()`  [EXTRACTED]
  src/components/Popup/Popup.jsx → src/components/PomodoroTimer/PomodoroTimer.jsx
- `updateBadge()` --calls--> `getTimerProgressColor()`  [EXTRACTED]
  src/utils/timerUtils.js → src/utils/themeColors.js
- `setDuration()` --calls--> `clampDuration()`  [EXTRACTED]
  src/index.js → src/utils/timerUtils.js
- `initializeTimer()` --calls--> `loadTimerState()`  [EXTRACTED]
  src/index.js → src/utils/timerUtils.js

## Import Cycles
- None detected.

## Communities (14 total, 3 thin omitted)

### Community 0 - "PomodoroTimer.jsx"
Cohesion: 0.15
Nodes (27): PomodoroTimer(), sendMessage(), clampVolume(), DEFAULT_SOUND_PRESET, DEFAULT_SOUND_VOLUME, getAudioContext(), getSoundPreset(), noteToFrequency() (+19 more)

### Community 1 - "manifest.json"
Cohesion: 0.08
Nodes (23): action, default_icon, default_popup, default_title, background, service_worker, 128, 16 (+15 more)

### Community 2 - "index.js"
Cohesion: 0.22
Nodes (21): clearAlarms(), completeTimer(), ensureOffscreenDocument(), getSettings(), getState(), initializeTimer(), pauseTimer(), playCompletionSound() (+13 more)

### Community 3 - "react"
Cohesion: 0.31
Nodes (7): dependencies, react@^18.2.0, react-dom@^18.2.0, react, react-dom, Popup(), root

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (48): description, devDependencies, @babel/core@^7.23.0, babel-eslint@^10.1.0, @babel/eslint-parser@^7.28.5, babel-loader@^9.1.0, @babel/preset-env@^7.23.0, @babel/preset-react@^7.22.0 (+40 more)

### Community 6 - "Chrome Web Store — Store Listing & Metadata"
Cohesion: 0.15
Nodes (13): 1. Product Details, 2. Detailed Description (Formatted for Web Store), 3. Visual Assets Upload Checklist, 4. Privacy Practices Tab (Copy & Paste for CWS Review), 5. Distribution Settings, Category, Chrome Web Store — Store Listing & Metadata, Data Usage Declarations (Checkboxes) (+5 more)

### Community 7 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, format, generate:assets, graphify:check, graphify:update, graphify:wiki, lint (+3 more)

### Community 8 - "author"
Cohesion: 0.50
Nodes (4): author, email, name, url

### Community 9 - "🚀 Step-by-Step Submission Walkthrough"
Cohesion: 0.10
Nodes (17): Chrome Web Store — Gold Standard Submission Guide, 📋 Prerequisites Checklist, Step 1: Open Chrome Developer Dashboard, Step 2: Upload the Extension Package, Step 3: Fill in Store Listing Details, Step 4: Complete the Privacy Practices Tab, Step 5: Distribution & Pricing, Step 6: Submit for Review (+9 more)

### Community 10 - "generate_store_assets.py"
Cohesion: 0.18
Nodes (7): generate_repo_banner(), get_font(), add_glow(), create_gradient_bg(), generate_marquee_tile(), generate_small_tile(), get_font()

### Community 12 - "🍅 Pomodoro Timer"
Cohesion: 0.11
Nodes (19): 🛠️ Architecture & Under the Hood, 📦 Chrome Web Store Submission, Development Mode, ✨ Features, 🚀 Getting Started, 🎨 High-Contrast Light & Dark Themes, Installation & Build, ⏱️ Interactive Circular Dial (+11 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PomodoroTimer.jsx`, `package.json`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `PomodoroTimer.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14919354838709678 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `manifest.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.054901960784313725 - nodes in this community are weakly interconnected._
- **Should `🚀 Step-by-Step Submission Walkthrough` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `🍅 Pomodoro Timer` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._