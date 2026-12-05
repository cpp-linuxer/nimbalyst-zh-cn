"use strict";
// Nimbalyst 主进程汉化：原生菜单 / 托盘 / 系统对话框
(function () {
  if (global.__nimZhMainPatched) return;
  global.__nimZhMainPatched = true;

  var electron;
  try { electron = require("electron"); } catch (e) { return; }
  var Menu = electron.Menu, Tray = electron.Tray, dialog = electron.dialog;

  if (!Menu) return;

  var D = {
    "About Nimbalyst": "关于 Nimbalyst", "Actual Size": "实际大小",
    "Add to Dictionary": "添加到词典", "Agent Mode": "代理模式",
    "AI Usage Report": "AI 用量报告", "Always": "始终",
    "Approve Current Action": "批准当前操作", "Reject Current Action": "拒绝当前操作",
    "Attach Folder to Workspace...": "将文件夹附加到工作区...",
    "Attach Folder to Workspace": "将文件夹附加到工作区",
    "Bring All to Front": "全部置于前台", "Browse Issues on GitHub": "在 GitHub 上浏览议题",
    "Check for Updates...": "检查更新...", "Clear All Unread": "全部标记为已读",
    "Clear Recent Projects": "清除最近项目", "Close: Already Fixed": "关闭：已修复",
    "Close: Duplicate": "关闭：重复", "Close: Won't Do": "关闭：不予处理",
    "Close Project": "关闭项目", "Close Tab": "关闭标签页", "Community": "社区",
    "Content Search": "内容搜索", "Copy": "复制", "Copy as Markdown": "复制为 Markdown",
    "Crystal Dark": "水晶深色", "Cut": "剪切", "Dark": "深色", "Light": "浅色",
    "Database Browser": "数据库浏览器", "Developer": "开发者",
    "Developer Dashboard": "开发者仪表盘", "Diff Ergonomics Test Harness": "差异体验测试工具",
    "Documentation": "文档", "Edit": "编辑", "Extension SDK Documentation": "扩展 SDK 文档",
    "File": "文件", "Files Mode": "文件模式", "Find...": "查找...",
    "Find Next": "查找下一个", "Find Previous": "查找上一个",
    "Fleet Status Style": "舰队状态样式",
    "For assisting the development of Nimbalyst": "用于协助 Nimbalyst 的开发",
    "Force Reload": "强制重新加载", "GitHub Discussions": "GitHub 讨论", "Help": "帮助",
    "Hide Menu Bar Icon": "隐藏菜单栏图标", "Hide Others": "隐藏其他", "High": "高",
    "Import earlier sessions...": "导入早期会话...",
    "Install Chrome Extension": "安装 Chrome 扩展",
    "Install 'nimbalyst' Command in PATH...": "在 PATH 中安装 'nimbalyst' 命令...",
    "Join Discord": "加入 Discord", "Keyboard Shortcuts": "键盘快捷键",
    "Launch New Session...": "启动新会话...", "Launch Tutorial": "启动教程",
    "Low": "低", "Medium": "中", "Max": "最大", "Ultra": "极高", "xHigh": "超高",
    "Memory Search": "记忆搜索", "Menu Bar Item": "菜单栏项", "Messages": "消息",
    "Minimize": "最小化", "Navigate Back": "后退", "Navigate Forward": "前进",
    "Needs Attention": "需要关注", "New": "新建", "New Browser Tab": "新建浏览器标签页",
    "New Extension Project...": "新建扩展项目...", "New file": "新建文件",
    "New File...": "新建文件...", "New item": "新建条目", "New session": "新建会话",
    "New Session": "新建会话", "New shared doc": "新建共享文档",
    "New Tracker Item...": "新建跟踪项...", "Next Tab": "下一个标签页",
    "No Recent Projects": "无最近项目", "No suggestions": "无建议", "now": "现在",
    "Off": "关", "Open...": "打开...", "Open Debug Log": "打开调试日志",
    "Open Documents": "打开文档", "Open Main Log": "打开主日志",
    "Open Nimbalyst": "打开 Nimbalyst", "Open Project...": "打开项目...",
    "Open Projects": "打开项目", "Open User Data Directory": "打开用户数据目录",
    "Opus (Weekly)": "Opus（每周）", "Organization Messages": "组织消息",
    "Paste": "粘贴", "Prevent Sleep": "阻止休眠", "Previous Tab": "上一个标签页",
    "Project Manager": "项目管理器", "Prompt Quick Open": "提示词快速打开",
    "Quick Open": "快速打开", "Quit": "退出",
    "Read Nimbalyst database": "读取 Nimbalyst 数据库", "Read secrets": "读取密钥",
    "Recent Projects": "最近项目", "Redo": "重做", "Refresh File Tree": "刷新文件树",
    "Register MCP tools": "注册 MCP 工具", "Reload": "重新加载",
    "Reopen Closed Tab": "重新打开已关闭标签页", "Reset All Tips": "重置全部提示",
    "Reset All Walkthroughs": "重置全部引导",
    "Reset Worktree Onboarding": "重置工作树引导", "Rotate Logs": "轮转日志",
    "Run AI sessions": "运行 AI 会话", "Run commands in terminals": "在终端中运行命令",
    "Running": "运行中", "Save": "保存", "Select All": "全选",
    "Send Feedback...": "发送反馈...", "Services": "服务",
    "Session Quick Open": "会话快速打开", "Settings...": "设置...",
    "Show All": "全部显示", "Show Commands Toast": "显示命令提示条",
    "Show Database Recovery Dialog": "显示数据库恢复对话框", "Show Dialogs": "显示对话框",
    "Show Discord Invitation": "显示 Discord 邀请",
    "Show Extension Project Intro": "显示扩展项目介绍",
    "Show Figma MCP Migration Toast": "显示 Figma MCP 迁移提示条",
    "Show Fleet Status": "显示舰队状态",
    "Show Onboarding (Existing User)": "显示新手引导（老用户）",
    "Show Onboarding (New User)": "显示新手引导（新用户）",
    "Show Splash Screen": "显示启动画面", "Show Tips": "显示提示",
    "Show Trust Toast": "显示信任提示条",
    "Show Update Error Toast": "显示更新错误提示条", "Show Walkthroughs": "显示引导",
    "Show Windows Warning": "显示 Windows 警告",
    "Show Worktree Onboarding": "显示工作树引导", "Switch Project": "切换项目",
    "System": "系统", "Team Quick Open": "团队快速打开", "Theme": "主题",
    "Toggle AI Chat Panel": "切换 AI 聊天面板", "Toggle Bottom Panel": "切换底部面板",
    "Toggle Developer Tools": "切换开发者工具",
    "Toggle Expanded Tab": "切换展开标签页", "Toggle Full Screen": "切换全屏",
    "Undo": "撤销", "Uninstall 'nimbalyst' Command...": "卸载 'nimbalyst' 命令...",
    "Unread": "未读", "View": "视图", "View Folder History...": "查看文件夹历史...",
    "View Local History...": "查看本地历史...", "Weekly": "每周", "Welcome": "欢迎",
    "When Plugged In": "接通电源时", "Window": "窗口", "Workspace files": "工作区文件",
    "Write Nimbalyst database": "写入 Nimbalyst 数据库", "Zoom In": "放大",
    "Zoom In (alt)": "放大 (alt)", "Zoom In (numpad)": "放大 (小键盘)",
    "Zoom In (Shift+=)": "放大 (Shift+=)", "Zoom Out": "缩小",
    "Zoom Out (numpad)": "缩小 (小键盘)",

    "AI Session": "AI 会话", "AI Session in Progress": "AI 会话进行中",
    "An AI session is currently running.": "当前有 AI 会话正在运行。",
    "If you quit now, the current AI response will be lost. Are you sure you want to quit?": "现在退出将丢失当前 AI 回复。确定要退出吗？",
    "Would you like to reload the window?": "要重新加载窗口吗？",
    "The window is not responding": "窗口无响应",
    "Project Manager is not responding": "项目管理器无响应",
    "Project Manager - Nimbalyst": "项目管理器 - Nimbalyst",
    "Folder Not Empty": "文件夹非空", "Create New Workspace": "创建新工作区",
    "Create Project": "创建项目", "Create New Extension Project": "创建新扩展项目",
    "Choose an empty folder for the new extension project.": "请为新扩展项目选择一个空文件夹。",
    "Choose a folder linked to this organization": "选择一个与此组织关联的文件夹",
    "Create": "创建", "Export": "导出", "Export Session as HTML": "将会话导出为 HTML",
    "Export to PDF": "导出为 PDF", "Save a copy": "保存副本",
    "Delete a preserved database copy?": "删除保留的数据库副本？",
    "Nimbalyst - Database Initialization Failed": "Nimbalyst - 数据库初始化失败",
    "Nimbalyst - Database Locked (Ambiguous)": "Nimbalyst - 数据库被锁定（无法确定）",
    "Nimbalyst - Database Recovered": "Nimbalyst - 数据库已恢复",
    "Nimbalyst - Restore Your Data": "Nimbalyst - 恢复你的数据",
    "Nimbalyst - Start Fresh?": "Nimbalyst - 重新开始？",
    "The application database was corrupted and has been automatically repaired.": "应用数据库已损坏，并已自动修复。",
    "No file data has been lost.": "没有文件数据丢失。",
    "The database could not be started.": "无法启动数据库。",
    "The record of the database switch could not be copied aside, so the restore was not attempted. Nothing was moved.": "无法备份数据库切换记录，因此未尝试恢复。没有移动任何内容。",
    "No interrupted recovery.": "没有中断的恢复。",
    "Import encrypted recovery bundle": "导入加密恢复包",
    "Save encrypted organization recovery bundle": "保存加密的组织恢复包",
    "Export content-free recovery diagnostics": "导出不含内容的恢复诊断信息",
    "That recovery candidate is not one of the artifacts found on this computer.": "该恢复候选项不是在本机上找到的产物之一。",
    "This will clear your AI chat sessions.": "这将清除你的 AI 聊天会话。",
    "Your files will not be affected, but all AI chat history will be permanently deleted.\n\nAre you sure you want to continue?": "你的文件不会受影响，但所有 AI 聊天历史将被永久删除。\n\n确定要继续吗？",
    "A new update is ready to install": "新更新已准备好安装",
    "Certificate verification failed: the update signature does not match": "证书校验失败：更新签名不匹配",
    "Checking for release artifact...": "正在检查发布产物...",
    "No release artifact found, cloning source...": "未找到发布产物，正在克隆源码...",
    "Update checking is not available in development mode": "开发模式下无法检查更新",
    "Cannot merge: uncommitted changes in main repository and auto-stash failed. Please commit or stash changes manually.": "无法合并：主仓库有未提交更改且自动贮藏失败。请手动提交或贮藏更改。",
    "Cannot rebase: uncommitted changes have merge conflicts. Please use AI to resolve the conflicts first, or commit/discard the changes.": "无法变基：未提交更改存在合并冲突。请先用 AI 解决冲突，或提交/丢弃这些更改。",
    "Merge conflicts detected. Please resolve conflicts manually.": "检测到合并冲突。请手动解决冲突。",
    "Internal error: stash created with wrong message. Please contact support.": "内部错误：创建的贮藏信息不正确。请联系支持。",
    "Internal error: worktree uncommitted changes were modified during merge. Please check your worktree status.": "内部错误：合并期间工作树的未提交更改被修改。请检查工作树状态。",
    "Cannot tell whether another Nimbalyst is already running.": "无法判断是否已有另一个 Nimbalyst 在运行。",
    "Authentication failed. Please log in to continue.": "身份验证失败。请登录后继续。",
    "Authorization was cancelled.": "授权已取消。",
    "Codex CLI is unavailable.": "Codex CLI 不可用。",
    "Failed to start Codex login.": "启动 Codex 登录失败。",
    "Opened ChatGPT login in your browser.": "已在浏览器中打开 ChatGPT 登录。",
    "Terminal window opened. Type /logout and press Enter to complete logout.": "终端窗口已打开。输入 /logout 并按回车完成退出登录。",
    "OpenAI API key not configured": "未配置 OpenAI API 密钥",
    "Shell command unavailable": "Shell 命令不可用",
    "Notifications Enabled": "通知已启用", "Choose Completion Sound": "选择完成提示音",
    "Use Sound": "使用提示音",
    "Listening paused. The mic will reactivate automatically when a task completes or an event needs attention.": "监听已暂停。任务完成或有事件需要关注时，麦克风会自动重新启用。",
    "Dictation was cancelled while starting.": "语音输入在启动时被取消。",
    "Dictation was stopped before it started.": "语音输入在开始前已停止。",
    "The dictation helper stopped unexpectedly.": "语音输入辅助进程意外停止。",
    "Voice connection was lost and could not be restored.": "语音连接已丢失且无法恢复。",
    "Welcome to Nimbalyst": "欢迎使用 Nimbalyst", "Log Rotation": "日志轮转",
    "Logs Rotated": "日志已轮转",
    "Workspace is not trusted. Please trust the workspace to use AI tools.": "工作区未被信任。请信任该工作区以使用 AI 工具。",
    "Tool call denied by user": "工具调用被用户拒绝",
    "Tool call denied by workspace policy": "工具调用被工作区策略拒绝",
    "Tool executed successfully": "工具执行成功",
    "The remote MCP server could not be reached through Nimbalyst.": "无法通过 Nimbalyst 访问远程 MCP 服务器。",
    "Extensions can add custom editors, AI tools, panels, commands, and other workspace features.": "扩展可以添加自定义编辑器、AI 工具、面板、命令及其他工作区功能。",
    "Build With Extensions": "使用扩展构建",
    "Personal pages live in the desktop app.": "个人页面位于桌面应用中。",
    "Prompts and answers are cited from the desktop app; only comments here.": "提示词与回答引用自桌面应用；此处仅评论。",
    "Only markdown pages can be created here.": "此处只能创建 Markdown 页面。",
    "My Document": "我的文档", "New blitz": "新建 Blitz",
    "New conversation": "新建对话", "Organization": "组织", "Home": "主页",
    "Terminal": "终端", "Tasks": "任务", "Bugs": "缺陷", "Ideas": "想法",
    "Analysis": "分析", "All Plans": "全部计划", "All Tracker Items": "全部跟踪项",
    "An archived tracker cannot be shared with the team.": "已归档的跟踪器无法与团队共享。",
    "This tracker already belongs to the team. Run sharing again to finish publishing any items left by an earlier failure.": "此跟踪器已属于团队。再次执行共享以完成发布之前失败遗留的条目。",
    "An item cannot link to itself on this field": "条目不能在此字段上链接到自身",
    "Issue Key Prefix Unavailable": "议题键前缀不可用",
    "That issue-key prefix could not be assigned.": "无法分配该议题键前缀。",
    "prefix must be 2-5 uppercase letters.": "前缀必须为 2-5 个大写字母。",
    "Timed out waiting for the server to confirm the issue-key prefix.": "等待服务器确认议题键前缀超时。",
    "Tracker sync must be connected before changing the issue-key prefix.": "更改议题键前缀前必须先连接跟踪器同步。",
    "Tracker sync disconnected before the prefix change was confirmed.": "前缀更改确认前跟踪器同步已断开。",
    "Could not read the current shared document state.": "无法读取当前共享文档状态。",
    "Failed to write the local file back into the shared document.": "将本地文件写回共享文档失败。",
    "No local source is linked to this shared document.": "没有本地源链接到此共享文档。",
    "The linked local source file is not available in this workspace.": "此工作区中无法使用关联的本地源文件。",
    "The local file already matches the shared document.": "本地文件已与共享文档一致。",
    "The local source and shared document already match the last synced baseline.": "本地源与共享文档已与上次同步基线一致。",
    "Updated the local file from the shared document.": "已根据共享文档更新本地文件。",
    "Uploaded the current local file into the shared document.": "已将当前本地文件上传到共享文档。",
    "This team's server must be updated before new types can be created here.": "必须先更新此团队的服务器，才能在此创建新类型。",
    "Timed out while waiting for the collaborative comment operation.": "等待协作评论操作超时。",
    "Request aborted": "请求已中止", "Method not found": "方法未找到",
    "Method not allowed.": "方法不允许。", "Parse error": "解析错误", "Queued.": "已排队。",
    "Task queued. You will be notified when it completes.": "任务已排队。完成后会通知你。",
    "Task queued; it auto-sends after a short countdown the user controls. You will be notified when it completes.": "任务已排队；将在用户可控的短暂倒计时后自动发送。完成后会通知你。",
    "Draft ready for author review. Nothing has been published or sent, and this call is not waiting for a recipient.": "草稿已准备好供作者审阅。尚未发布或发送，此调用也不在等待接收者。",
    "Sync requires sign-in. Ask the user to sign in via Settings > Sync (or use the existing UI), then retry this tool.": "同步需要登录。请让用户通过 设置 > 同步 登录（或使用现有界面），然后重试此工具。",
    "Content streamed to editor": "内容已流式传输到编辑器", "Disconnected": "已断开",
    "high": "高", "Duplicate id; this copy gets a new one": "ID 重复；此副本将获得新 ID",
    "Duplicate row id": "行 ID 重复", "Invalid Base64 string": "无效的 Base64 字符串",
    "URL must be parseable": "URL 必须可解析",
    "URL cannot use javascript:, data:, or vbscript: scheme": "URL 不能使用 javascript:、data: 或 vbscript: 协议",

    "Attach Folder": "附加文件夹", "Cancel": "取消",
    "All Files": "所有文件", "Audio": "音频", "Images": "图片", "Folders": "文件夹",
    "Encrypted Nimbalyst recovery bundle": "Nimbalyst 加密恢复包",
    "HTML Files": "HTML 文件", "Markdown Files": "Markdown 文件",
    "PDF Files": "PDF 文件", "Recovery diagnostics": "恢复诊断信息",
    "Text Files": "文本文件",
    "Delete Permanently": "永久删除", "Don't Show Again": "不再显示",
    "Continue": "继续", "Open Anyway (clear lock)": "仍然打开（清除锁）",
    "Yes, Start Fresh": "是，重新开始", "OK": "确定", "Quit Anyway": "仍然退出",
    "Keep Waiting": "继续等待", "Replace": "替换"
  };

  function tr(s) {
    if (typeof s !== "string" || !s) return s;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], t = s.trim();
    if (!t) return s;
    var v = D[t];
    if (v === undefined) v = D[t.replace(/\.\.\./g, "…")];
    if (v === undefined) v = D[t.replace(/…/g, "...")];
    if (v === undefined) {
      var m = t.match(/(\.\.\.|…)$/);
      if (m) {
        var b = D[t.slice(0, t.length - m[0].length)];
        if (b !== undefined) v = b + m[0];
      }
    }
    if (v === undefined) return s;
    return lead + v + tail;
  }

  function trTemplate(tpl) {
    if (!Array.isArray(tpl)) return tpl;
    return tpl.map(function (it) {
      if (!it || typeof it !== "object") return it;
      var o = {};
      for (var k in it) o[k] = it[k];
      if (typeof o.label === "string") o.label = tr(o.label);
      if (typeof o.sublabel === "string") o.sublabel = tr(o.sublabel);
      if (Array.isArray(o.submenu)) o.submenu = trTemplate(o.submenu);
      return o;
    });
  }

  function trMenu(menu) {
    if (!menu || !menu.items) return menu;
    for (var i = 0; i < menu.items.length; i++) {
      var it = menu.items[i];
      try {
        if (typeof it.label === "string" && it.label) it.label = tr(it.label);
        if (typeof it.sublabel === "string" && it.sublabel) it.sublabel = tr(it.sublabel);
        if (it.submenu) trMenu(it.submenu);
      } catch (e) {}
    }
    return menu;
  }

  var origBuild = Menu.buildFromTemplate;
  Menu.buildFromTemplate = function (tpl) {
    return origBuild.call(Menu, trTemplate(tpl));
  };

  ["append", "insert"].forEach(function (m) {
    var orig = Menu.prototype[m];
    if (typeof orig !== "function") return;
    Menu.prototype[m] = function () {
      var r = orig.apply(this, arguments);
      try {
        var it = m === "append" ? arguments[0] : arguments[1];
        if (it && typeof it.label === "string") it.label = tr(it.label);
        if (it && it.submenu) trMenu(it.submenu);
      } catch (e) {}
      return r;
    };
  });

  var origPopup = Menu.prototype.popup;
  if (typeof origPopup === "function") {
    Menu.prototype.popup = function () {
      try { trMenu(this); } catch (e) {}
      return origPopup.apply(this, arguments);
    };
  }

  var origSetApp = Menu.setApplicationMenu;
  if (typeof origSetApp === "function") {
    Menu.setApplicationMenu = function (menu) {
      try { trMenu(menu); } catch (e) {}
      return origSetApp.call(Menu, menu);
    };
  }

  if (Tray && Tray.prototype && typeof Tray.prototype.setContextMenu === "function") {
    var origTray = Tray.prototype.setContextMenu;
    Tray.prototype.setContextMenu = function (menu) {
      try { trMenu(menu); } catch (e) {}
      return origTray.call(this, menu);
    };
  }

  if (dialog) {
    function trOpts(o) {
      if (!o || typeof o !== "object") return o;
      ["message", "detail", "title", "checkboxLabel", "buttonLabel"].forEach(function (k) {
        if (typeof o[k] === "string") o[k] = tr(o[k]);
      });
      if (Array.isArray(o.buttons)) o.buttons = o.buttons.map(tr);
      if (Array.isArray(o.filters)) {
        o.filters.forEach(function (f) {
          if (f && typeof f.name === "string") f.name = tr(f.name);
        });
      }
      return o;
    }
    ["showMessageBox", "showMessageBoxSync", "showOpenDialog", "showOpenDialogSync",
     "showSaveDialog", "showSaveDialogSync"].forEach(function (m) {
      var orig = dialog[m];
      if (typeof orig !== "function") return;
      dialog[m] = function () {
        var a = Array.prototype.slice.call(arguments);
        for (var i = 0; i < a.length; i++) {
          if (a[i] && typeof a[i] === "object" && !Array.isArray(a[i])) trOpts(a[i]);
        }
        return orig.apply(dialog, a);
      };
    });
    if (typeof dialog.showErrorBox === "function") {
      var origErr = dialog.showErrorBox;
      dialog.showErrorBox = function (title, content) {
        return origErr.call(dialog, tr(title), tr(content));
      };
    }
  }
})();