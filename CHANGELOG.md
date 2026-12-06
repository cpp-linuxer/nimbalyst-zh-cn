# 更新日志

## v0.1.2 — 2026-12-06

### 修复

- **自激循环导致 CPU 空转、风扇狂转**：`translateNode()` 在译文与原文相同时仍会写回
  `node.nodeValue`，触发 `characterData` mutation 后被 `MutationObserver` 重新调度，
  形成无限循环。触发点是词典里的自身映射（如 `"master": "master"`）。
  实测空转时约 **17 万次 mutation/秒**，约占 **2/3 个 CPU 核心**，
  表现为"没开什么程序，风扇却一直转"。

### 性能

- 同值写回保护：`out === raw` 时直接返回，从根源断掉循环。
- 队列用 `Set` 去重；祖先已在队列里时跳过整棵子树，避免同一区域被反复遍历。
- `inSkip()` 提前到字典查找之前，Monaco / `contenteditable` 等代码区不再做无谓匹配。
- `MutationObserver` 开启 `characterDataOldValue`，忽略自身写回产生的回声 mutation。
- 兜底全量扫描从 4 秒放宽到 15 秒，并改到 `requestIdleCallback` 中执行。
- 监听 `visibilitychange`，窗口从后台恢复时立即 flush 积压队列。

### 其它

- 移除无意义的 `"master": "master"` 自身映射。
- README 增加「性能设计」章节，说明维护时必须遵守的三条不变量。

## v0.1.1

- 优化汉化脚本性能，修复 `apply.sh` 在 Nimbalyst 运行中打补丁的问题。

## v0.1.0

- 首个版本：渲染进程词典翻译 + 主进程菜单翻译 + 一键安装脚本。
