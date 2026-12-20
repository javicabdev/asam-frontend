#!/usr/bin/env bash
#
# Netlify "ignore" command (see [build] in netlify.toml).
# Exit 0 = skip the build, exit 1 = build. Build minutes are limited on the free
# plan, so a push that cannot change the published app does not need a build.
#
# A build is skipped only when every changed file is in the list below (tests,
# docs, editor and CI settings). Anything else, and any doubt, builds.

set -u

BUILD=1
SKIP=0

previous="${CACHED_COMMIT_REF:-}"
current="${COMMIT_REF:-}"

# No previous build to compare with (first build, cleared cache): build.
if [ -z "$previous" ] || [ -z "$current" ] || [ "$previous" = "$current" ]; then
  exit $BUILD
fi

# The previous commit may be missing from the clone (rebased or shallow): build.
if ! git cat-file -e "${previous}^{commit}" 2>/dev/null; then
  exit $BUILD
fi

git diff --quiet "$previous" "$current" -- . \
  ':(exclude,glob)**/*.md' \
  ':(exclude)docs' \
  ':(exclude).github' \
  ':(exclude).vscode' \
  ':(exclude)src/test' \
  ':(exclude,glob)**/__tests__/**' \
  ':(exclude,glob)**/*.test.ts' \
  ':(exclude,glob)**/*.test.tsx' \
  ':(exclude)vitest.config.ts' \
  ':(exclude)eslint.config.js' \
  ':(exclude)prettier.config.js'

# 0 = nothing outside the list changed; 1 = something did; other = git error.
if [ $? -eq 0 ]; then
  echo "Only tests, docs or tooling changed: skipping the build."
  exit $SKIP
fi

exit $BUILD
