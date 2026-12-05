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
- **界面卡顿 / 风扇狂转 / CPU 占用高**：v0.1.0 及更早版本的 `zh-cn.js` 在页面大量文本变动时（如 AI 流式输出）会重复遍历 DOM，导致 CPU 占用过高。升级到 v0.1.1 已修复。
- **国内网络 Codex 无法联网**：这是网络问题（直连 OpenAI 被墙），与本补丁无关，需自行配置代理。
- **更新后脚本报错**：说明新版本改变了注入点结构，请检查 `out/renderer/index.html` 与 `out/main/index.js`。

## 许可

[MIT](./LICENSE)
