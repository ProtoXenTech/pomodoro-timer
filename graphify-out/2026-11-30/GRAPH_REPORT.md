# Graph Report - pomodoro-timer  (2026-11-30)

## Corpus Check
- 19 files · ~10,030 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 5, .scss 1)

## Summary
- 211 nodes · 329 edges · 16 communities (13 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5dc7de66`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PomodoroTimer.jsx
- manifest.json
- index.js
- react
- webpack.config.js
- package.json
- Chrome Web Store — Store Listing & Metadata
- scripts
- author
- 🚀 Step-by-Step Submission Walkthrough
- generate_store_assets.py
- Privacy Policy for Pomodoro Timer
- 🍅 Pomodoro Timer
- AGENTS.md — pomodoro-timer

## God Nodes (most connected - your core abstractions)
1. `PomodoroTimer()` - 16 edges
2. `scripts` - 11 edges
3. `updateBadge()` - 10 edges
4. `completeTimer()` - 8 edges
5. `playSound()` - 8 edges
6. `getRemainingSeconds()` - 8 edges
7. `getState()` - 7 edges
8. `setState()` - 7 edges
9. `clearAlarms()` - 7 edges
10. `initializeTimer()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `PomodoroTimer()` --calls--> `getRemainingSeconds()`  [EXTRACTED]
  src/components/PomodoroTimer/PomodoroTimer.jsx → src/utils/timerUtils.js
- `PomodoroTimer()` --calls--> `loadTimerState()`  [EXTRACTED]
  src/components/PomodoroTimer/PomodoroTimer.jsx → src/utils/timerUtils.js
- `Popup()` --calls--> `PomodoroTimer()`  [EXTRACTED]
  src/components/Popup/Popup.jsx → src/components/PomodoroTimer/PomodoroTimer.jsx
- `setDuration()` --calls--> `clampDuration()`  [EXTRACTED]
  src/index.js → src/utils/timerUtils.js
- `updateBadge()` --calls--> `getTimerProgressColor()`  [EXTRACTED]
  src/utils/timerUtils.js → src/utils/themeColors.js

## Import Cycles
- None detected.

## Communities (16 total, 3 thin omitted)

### Community 0 - "PomodoroTimer.jsx"
Cohesion: 0.15
Nodes (26): PomodoroTimer(), sendMessage(), clampVolume(), DEFAULT_SOUND_PRESET, DEFAULT_SOUND_VOLUME, getAudioContext(), getSoundPreset(), noteToFrequency() (+18 more)

### Community 1 - "manifest.json"
Cohesion: 0.08
Nodes (23): action, default_icon, default_popup, default_title, background, service_worker, 128, 16 (+15 more)

### Community 2 - "index.js"
Cohesion: 0.21
Nodes (22): clearAlarms(), completeTimer(), ensureOffscreenDocument(), getSettings(), getState(), initializeTimer(), pauseTimer(), playCompletionSound() (+14 more)

### Community 3 - "react"
Cohesion: 0.31
Nodes (7): dependencies, react@^18.2.0, react-dom@^18.2.0, react, react-dom, Popup(), root

### Community 4 - "webpack.config.js"
Cohesion: 0.40
Nodes (3): CopyWebpackPlugin, HtmlWebpackPlugin, path

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (45): description, devDependencies, @babel/core@^7.23.0, babel-eslint@^10.1.0, @babel/eslint-parser@^7.28.5, babel-loader@^9.1.0, @babel/preset-env@^7.23.0, @babel/preset-react@^7.22.0 (+37 more)

### Community 6 - "Chrome Web Store — Store Listing & Metadata"
Cohesion: 0.14
Nodes (13): 1. Product Details, 2. Detailed Description (Formatted for Web Store), 3. Visual Assets Upload Checklist, 4. Privacy Practices Tab (Copy & Paste for CWS Review), 5. Distribution Settings, Category, Chrome Web Store — Store Listing & Metadata, Data Usage Declarations (Checkboxes) (+5 more)

### Community 7 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, format, generate:assets, graphify:check, graphify:update, graphify:wiki, lint (+3 more)

### Community 8 - "author"
Cohesion: 0.50
Nodes (4): author, email, name, url

### Community 9 - "🚀 Step-by-Step Submission Walkthrough"
Cohesion: 0.18
Nodes (10): Chrome Web Store — Gold Standard Submission Guide, 📋 Prerequisites Checklist, Step 1: Open Chrome Developer Dashboard, Step 2: Upload the Extension Package, Step 3: Fill in Store Listing Details, Step 4: Complete the Privacy Practices Tab, Step 5: Distribution & Pricing, Step 6: Submit for Review (+2 more)

### Community 10 - "generate_store_assets.py"
Cohesion: 0.29
Nodes (5): add_glow(), create_gradient_bg(), generate_marquee_tile(), generate_small_tile(), get_font()

### Community 11 - "Privacy Policy for Pomodoro Timer"
Cohesion: 0.25
Nodes (7): 1. Zero Data Collection, 2. Local Storage and Sync Usage, 3. Extension Permissions & Justifications, 4. Third-Party Services, 5. Changes to This Privacy Policy, 6. Contact Us, Privacy Policy for Pomodoro Timer

### Community 12 - "🍅 Pomodoro Timer"
Cohesion: 0.25
Nodes (7): 🔔 Completion sound, Development, 🚀 Getting Started, ⏱ How it works, 📄 License, 🍅 Pomodoro Timer, 🛠 Tech Stack

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PomodoroTimer.jsx`, `package.json`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Should `manifest.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06183574879227053 - nodes in this community are weakly interconnected._
- **Should `Chrome Web Store — Store Listing & Metadata` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._