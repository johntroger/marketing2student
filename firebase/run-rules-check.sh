#!/usr/bin/env bash
# Thử quy tắc Firestore trên máy giả lập, không chạm project thật. Cần Node 20+ và Java 21+.
# Cài công cụ vào thư mục tạm để không thêm firebase-tools vào package.json của web.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cp "$HERE/m2s.firestore.rules" "$HERE/rules-check.mjs" "$WORK/"
cd "$WORK"
echo '{"firestore":{"rules":"m2s.firestore.rules"},"emulators":{"firestore":{"port":8080},"ui":{"enabled":false}}}' > firebase.json
npm init -y >/dev/null
npm install --no-audit --no-fund --silent firebase@11 @firebase/rules-unit-testing@4 firebase-tools@14
npx firebase emulators:exec --project demo-m2s --only firestore "node rules-check.mjs"
