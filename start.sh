#!/usr/bin/env bash
# Starts Daily Quest. Close this window (or press Ctrl+C) to stop it.
cd "$(dirname "$0")" || exit 1   # go to the folder this file lives in

# First run on this computer? Install the dependencies.
if [ ! -d node_modules ]; then
  npm install
fi

npm run app