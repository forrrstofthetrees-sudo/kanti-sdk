#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
src=${1:?usage: engine/sync.sh /path/to/kanti-tts}
mkdir -p test
(
  cd "$src"
  echo 'a092897ea4fffca0c6d28a3a3a5793034e879c22484beaba1a56639765d5b0b1  SHA256SUMS' | shasum -a 256 -c -
  shasum -a 256 -c SHA256SUMS
)
grep -E '  (engine/|test/|LICENSE$|NOTICE$|CMUDICT-LICENSE$)' "$src/SHA256SUMS" > SHA256SUMS
while read -r sum file; do cp "$src/$file" "$file"; done < SHA256SUMS
shasum -a 256 -c SHA256SUMS
