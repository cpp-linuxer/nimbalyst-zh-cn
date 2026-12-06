# Nimbalyst 汉化补丁

把 [Nimbalyst](https://github.com/nimbalyst/nimbalyst) 桌面应用的界面汉化为简体中文的**非官方**补丁。

> 仅用于界面本地化，不改动任何功能逻辑。与 Nimbalyst 官方无关。

## 效果

- 渲染进程界面文本 → 简体中文（含约 6400+ 条静态词条 + 340 条动态模板规则）
- 原生菜单栏 / 托盘菜单 / 系统对话框 → 简体中文

## 原理

Nimbalyst 是 Electron 应用，界面文本在 `app.asar` 内。本补丁通过注入两段脚本实现翻译，不修改原应用的任何功能代码：

| 文件           | 作用                                            |
| ------------ | --------------------------------------------- |
| `zh-cn.js`   | 渲染进程 DOM 文本实时翻译（词典 + 动态模板 + MutationObserver） |
| `zh-main.js` | 主进程原生菜单 / 托盘 / 对话框翻译                          |
| `apply.sh`   | 一键解包 → 注入 → 重新打包的安装脚本                         |

## 性能设计（v0.1.2）

汉化脚本挂在 `MutationObserver` 上，处理的是整个界面的每一次文本变动，所以**任何"写回 DOM"的代码都必须幂等**。v0.1.2 修正了一个会自我放大的反馈环：

```
写入与原文相同的文本 → 触发 characterData mutation
→ observer 重新调度该节点 → 下一帧又写一次 → 无限循环
```

在 Nimbalyst 里 `"master": "master"` 这类**自身映射**会命中这条路径，实测空转时可达 **17 万次 mutation/秒**，直接吃掉约 2/3 个 CPU 核心（表现为"没开什么程序，风扇却一直转"）。

现在脚本遵守三条不变量：

1. **不写同值**：`out === raw` 时直接返回，绝不为了"保险"重写一遍。
2. **不重复入队**：每帧用 `Set` 去重；祖先已在队列里就跳过整棵子树。
3. **不碰代码区**：`inSkip()` 在查字典之前执行，Monaco / `contenteditable` / `PRE` / `CODE` 一律跳过。

另外兜底全量扫描从 4 秒放宽到 15 秒并放到 `requestIdleCallback` 里，窗口从后台恢复时通过 `visibilitychange` 立即补一次。

> 自己往词典里加词条时，请**不要**添加 `"Foo": "Foo"` 这种自身映射——现在会被第 1 条挡住，但没有任何意义。

## 适用版本

- **Nimbalyst v0.84.5**（Electron 45）
- 其它版本可能因内部结构变化而失效，需自行核对 `out/renderer/index.html` 与 `out/main/index.js` 的注入点。

## 安装

1. 下载本仓库（或 `git clone`）。
2. 确保已安装 Node.js（脚本依赖 `npx`，首次运行会联网拉取 `@electron/asar`）。
3. 运行安装脚本（v0.1.1 起支持运行中打补丁；保险起见也可先关闭 Nimbalyst）：

   ```bash
   ./apply.sh
   ```

   如果 Nimbalyst 不在默认位置（`~/.local/opt/Nimbalyst/opt/Nimbalyst/resources`），用环境变量指定：

   ```bash
   NIMBALYST_RES=/你的/Nimbalyst/resources ./apply.sh
   ```

4. 重新启动 Nimbalyst。

## 还原

安装脚本首次运行会备份原版为 `app.asar.bak`。要还原：

```bash
cp <resources目录>/app.asar.bak <resources目录>/app.asar
```

## 更新

每次 Nimbalyst 自动更新后，补丁会被覆盖，重新运行一次 `./apply.sh` 即可。

## 常见问题

- **部分文本仍是英文**：补丁按词条精确匹配，未收录的短语不会翻译。可自行往 `zh-cn.js` 的词典里追加。
- **界面卡顿 / 风扇狂转 / CPU 占用高**：v0.1.1 及更早版本存在"同值写回"的自激循环，空转时可达每秒十几万次 DOM mutation。升级到 **v0.1.2** 已修复（详见上文"性能设计"）。
- **国内网络 Codex 无法联网**：这是网络问题（直连 OpenAI 被墙），与本补丁无关，需自行配置代理。
- **更新后脚本报错**：说明新版本改变了注入点结构，请检查 `out/renderer/index.html` 与 `out/main/index.js`。

## 许可

[MIT](./LICENSE)
