#!/usr/bin/env bash
# 重新应用 Nimbalyst 汉化补丁（应用更新后运行一次即可）
#
# 用法：
#   ./apply.sh                                        # 自动使用默认安装位置
#   NIMBALYST_RES=/path/to/resources ./apply.sh       # 自定义 resources 目录
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
R="${NIMBALYST_RES:-$HOME/.local/opt/Nimbalyst/opt/Nimbalyst/resources}"
WORK="$(mktemp -d /tmp/nimbalyst-zh-XXXXXX)"
trap 'rm -rf "$WORK"' EXIT

if [ ! -f "$R/app.asar" ]; then
  echo "找不到 $R/app.asar"
  echo "请用 NIMBALYST_RES=/你的/resources目录 ./apply.sh 指定位置"
  exit 1
fi
[ -f "$R/app.asar.bak" ] || cp "$R/app.asar" "$R/app.asar.bak"

npx -y @electron/asar extract "$R/app.asar" "$WORK/app"

cp "$SRC/zh-cn.js" "$WORK/app/out/renderer/zh-cn.js"
node -e '
const fs=require("fs");const p=process.argv[1];let s=fs.readFileSync(p,"utf8");
if(!s.includes("./zh-cn.js")){
  const a="<script type=\"module\"";const i=s.indexOf(a);
  if(i<0)throw new Error("renderer index.html 结构已变化，请手动检查");
  s=s.slice(0,i)+"<script src=\"./zh-cn.js\"></script>\n  "+s.slice(i);
  fs.writeFileSync(p,s);console.log("renderer 注入完成");
}else console.log("renderer 已注入");
' "$WORK/app/out/renderer/index.html"

cp "$SRC/zh-main.js" "$WORK/app/out/main/zh-main.js"
node -e '
const fs=require("fs");const p=process.argv[1];let s=fs.readFileSync(p,"utf8");
if(!s.includes("zh-main.js")){
  const a="\"use strict\";\n";
  if(!s.startsWith(a))throw new Error("main index.js 结构已变化，请手动检查");
  s=a+"try{require(\"./zh-main.js\");}catch(e){console.error(\"[zh-main]\",e);}\n"+s.slice(a.length);
  fs.writeFileSync(p,s);console.log("main 注入完成");
}else console.log("main 已注入");
' "$WORK/app/out/main/index.js"

npx -y @electron/asar pack "$WORK/app" "$WORK/app-new.asar"
# 原子替换：直接 cp 覆盖会改写正在运行的进程映射的同一个 inode，导致页面损坏
cp "$WORK/app-new.asar" "$R/app.asar.new"
mv -f "$R/app.asar.new" "$R/app.asar"
echo "汉化补丁已应用：$R/app.asar"
echo "还原原版：cp $R/app.asar.bak $R/app.asar"
