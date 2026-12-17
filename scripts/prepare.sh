#!/usr/bin/env bash
# Copies the website into desktop/www or mobile/www and stamps the release version into it. Used by the GitHub workflow.
set -e
VERSION="${GITHUB_REF_NAME#v}"
sed -i "s#version:\"[^\"]*\"#version:\"$VERSION\"#; s#repo:\"[^\"]*\"#repo:\"$GITHUB_REPOSITORY\"#" config.js
sed -i "s/const V=\"[^\"]*\"/const V=\"$VERSION\"/" sw.js
rm -rf "$1/www"; mkdir -p "$1/www"
cp -r index.html styles.css app.js data.js config.js manifest.webmanifest sw.js native-push.js assets "$1/www/"
echo "Prepared $1/www for version $VERSION"
