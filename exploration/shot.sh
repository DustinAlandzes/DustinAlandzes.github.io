#!/bin/sh
# Wrapper: Chromium here lacks system libs (no sudo); user-local copies live in ~/.local/chromelibs/lib
cd "$(dirname "$0")" && FONTCONFIG_FILE="$HOME/.local/chromelibs/fonts.conf" LD_LIBRARY_PATH="$HOME/.local/chromelibs/lib:$LD_LIBRARY_PATH" exec node screenshot.mjs "$@"
