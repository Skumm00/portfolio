#!/bin/zsh
# Double-click to run the site at http://localhost:3000. Close this window to stop it.
cd "$(dirname "$0")" || exit 1
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
command -v npm >/dev/null || { echo "Node.js isn't installed. Get it from https://nodejs.org"; exit 1; }
[ -d node_modules ] || npm install || exit 1
npm run dev
