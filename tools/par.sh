#!/bin/sh
# Gebruik: tools/par.sh VAN TOT > uitvoer.jsonl   (macOS; gebruikt de ingebouwde JavaScriptCore)
# Let op: een proces gebruikt 1-4 GB geheugen; draai er hooguit twee tegelijk, met nice.
D=$(cd "$(dirname "$0")" && pwd)
TMP=$(mktemp -d)
python3 -c "
s=open('$D/../speeltafel/index.html').read();i=s.index('<script>')+8;j=s.index('</script>',i)
open('$TMP/engine.js','w').write(s[i:j])"
printf "load('%s');load('%s');load('%s');\n" "$D/stub.js" "$TMP/engine.js" "$D/par.js" > "$TMP/run.js"
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc "$TMP/run.js" -- "$1" "$2"
rm -rf "$TMP"
