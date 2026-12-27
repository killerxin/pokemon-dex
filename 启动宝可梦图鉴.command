#!/bin/zsh
set -eu
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "${0:A:h}"
export HOST=127.0.0.1 PORT=4173
url="http://$HOST:$PORT/"

ready() {
  /usr/bin/curl -fsS --max-time 2 "${url}api/health" 2>/dev/null | /usr/bin/grep -q '"status":"ok"' &&
    /usr/bin/curl -fsS --max-time 2 "$url" 2>/dev/null | /usr/bin/grep -q '<title>添の宝可梦图鉴'
}

if ready; then
  print "图鉴已在运行，正在打开网页。"
  /usr/bin/open "${url}#dex"
  exit 0
fi
if /usr/sbin/lsof -nP -t -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  print "端口 $PORT 已被其他服务占用。请检查占用端口的程序后再试。"
  exit 1
fi
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  print "未找到 Node.js 和 npm，请先安装 Node.js 24。"
  exit 1
fi
if [[ ! -d node_modules ]]; then
  print "首次启动需要联网安装项目依赖。"
  npm ci --include=dev
fi
if [[ ! -s .server/index.mjs || ! -s dist/index.html || package.json -nt dist/index.html || package.json -nt .server/index.mjs ]]; then
  npm run build
fi
print "图鉴地址为 ${url}#dex。请保持此窗口打开，按 Ctrl+C 停止。"
(
  for attempt in {1..30}; do
    if ready; then
      /usr/bin/open "${url}#dex"
      exit 0
    fi
    /bin/sleep 0.5
  done
  print "启动时间较长。可稍后在浏览器中打开 ${url}#dex。"
) &
NODE_ENV=production exec node .server/index.mjs
