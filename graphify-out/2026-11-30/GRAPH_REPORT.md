# Graph Report - pomodoro-timer  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 150 nodes · 268 edges · 25 communities (9 shown, 16 thin omitted)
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
- devDependencies
- scripts
- author
- @babel/core@^7.23.0
- babel-eslint@^10.1.0
- babel-loader@^9.1.0
- @babel/preset-env@^7.23.0
- @babel/preset-react@^7.22.0
- eslint-config-react@^1.1.7
- eslint-plugin-react@^7.37.5
- eslint-plugin-react-hooks@^4.6.2
- prettier@^3.0.0
- sass@^1.97.2
- sass-loader@^16.0.6
- style-loader@^3.3.0
- webpack@^5.88.0
- webpack-cli@^5.1.0

## God Nodes (most connected - your core abstractions)
1. `PomodoroTimer()` - 16 edges
2. `updateBadge()` - 10 edges
3. `playSound()` - 8 edges
4. `completeTimer()` - 8 edges
5. `getRemainingSeconds()` - 8 edges
6. `clearAlarms()` - 7 edges
7. `getState()` - 7 edges
8. `initializeTimer()` - 7 edges
9. `setState()` - 7 edges
10. `loadTimerState()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `PomodoroTimer()` --calls--> `getRemainingSeconds()`  [EXTRACTED]
  src/components/PomodoroTimer/PomodoroTimer.jsx → src/utils/timerUtils.js
- `PomodoroTimer()` --calls--> `loadTimerState()`  [EXTRACTED]
  src/components/PomodoroTimer/PomodoroTimer.jsx → src/utils/timerUtils.js
- `Popup()` --calls--> `PomodoroTimer()`  [EXTRACTED]
  src/components/Popup/Popup.jsx → src/components/PomodoroTimer/PomodoroTimer.jsx
- `updateBadge()` --calls--> `getTimerProgressColor()`  [EXTRACTED]
  src/utils/timerUtils.js → src/utils/themeColors.js
- `setDuration()` --calls--> `clampDuration()`  [EXTRACTED]
  src/index.js → src/utils/timerUtils.js

## Import Cycles
- None detected.

## Communities (25 total, 16 thin omitted)

### Community 0 - "PomodoroTimer.jsx"
Cohesion: 0.13
Nodes (29): PomodoroTimer(), sendMessage(), clampVolume(), DEFAULT_SOUND_PRESET, DEFAULT_SOUND_VOLUME, getAudioContext(), getSoundPreset(), noteToFrequency() (+21 more)

### Community 1 - "manifest.json"
Cohesion: 0.09
Nodes (22): action, default_icon, default_popup, default_title, background, service_worker, 128, 16 (+14 more)

### Community 2 - "index.js"
Cohesion: 0.27
Nodes (19): clearAlarms(), completeTimer(), ensureOffscreenDocument(), getSettings(), getState(), initializeTimer(), pauseTimer(), playCompletionSound() (+11 more)

### Community 3 - "react"
Cohesion: 0.31
Nodes (7): dependencies, react@^18.2.0, react-dom@^18.2.0, react, react-dom, Popup(), root

### Community 4 - "webpack.config.js"
Cohesion: 0.22
Nodes (7): copy-webpack-plugin@^11.0.0, html-webpack-plugin@^5.5.0, copy-webpack-plugin, html-webpack-plugin, CopyWebpackPlugin, HtmlWebpackPlugin, path

### Community 5 - "package.json"
Cohesion: 0.29
Nodes (6): description, keywords, license, main, name, version

### Community 6 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, @babel/eslint-parser@^7.28.5, css-loader@^6.8.0, eslint@^8.50.0, @babel/eslint-parser, css-loader, eslint

### Community 7 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, format, lint, lint:fix, start

### Community 8 - "author"
Cohesion: 0.50
Nodes (4): author, email, name, url

## Knowledge Gaps
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PomodoroTimer.jsx`, `package.json`?**
  _High betweenness centrality (0.342) - this node is a cross-community bridge._
- **Should `PomodoroTimer.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13012477718360071 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `webpack.config.js`, `package.json`, `@babel/core@^7.23.0`, `babel-eslint@^10.1.0`, `babel-loader@^9.1.0`, `@babel/preset-env@^7.23.0`, `@babel/preset-react@^7.22.0`, `eslint-config-react@^1.1.7`, `eslint-plugin-react@^7.37.5`, `eslint-plugin-react-hooks@^4.6.2`, `prettier@^3.0.0`, `sass@^1.97.2`, `sass-loader@^16.0.6`, `style-loader@^3.3.0`, `webpack@^5.88.0`, `webpack-cli@^5.1.0`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `manifest.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._