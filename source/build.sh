#!/bin/bash
# Bundles the game into a flat folder "dist" (index.html, teacher.html, student.js, teacher.js)
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir dist
npx esbuild src/student.js --bundle --minify --target=es2020 --format=iife --outfile=dist/student.js --log-level=warning
npx esbuild src/teacher.js --bundle --minify --target=es2020 --format=iife --outfile=dist/teacher.js --log-level=warning
cp src/index.html src/teacher.html dist/
cp sounds/*.mp3 dist/ 2>/dev/null || true   # small sound files go next to index.html
cp images/*.jpg dist/
ls -la dist
