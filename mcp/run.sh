#!/usr/bin/env bash
# Launch the MCP server with the Node version from .nvmrc (via nvm).
# nvm output goes to stderr so it can't corrupt the stdio JSON-RPC stream.
set -euo pipefail
cd "$(dirname "$(readlink -f "$0")")"
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
. "$NVM_DIR/nvm.sh" --no-use
nvm use --silent >&2
exec node server.mjs
