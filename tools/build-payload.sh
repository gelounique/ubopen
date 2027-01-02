#!/bin/bash
# Windows-Payload aus dem vorherigen Setup: Runtime + Engines bleiben, App-Dateien, Icon und Version werden ersetzt.
# Aufruf: tools/build-payload.sh <altes UBOpen-Setup-x.y.z.exe>   → /tmp/payload.zip, danach tools/build-setup.sh
set -e
R="$(cd "$(dirname "$0")/.." && pwd)"; P=/tmp/payload; VER=$(node -p "require('$R/app/package.json').version")
rm -rf $P /tmp/payload.zip; mkdir -p $P
python3 - "$1" <<'PY'
import struct,sys
f=open(sys.argv[1],'rb'); f.seek(-16,2); t=f.read(); assert t[:8]==b'UBOPAYLD'; off=struct.unpack('<Q',t[8:])[0]; f.seek(off); open('/tmp/payload-alt.zip','wb').write(f.read()[:-16])
PY
(cd $P && unzip -qo /tmp/payload-alt.zip); rm /tmp/payload-alt.zip
(cd "$R" && node tools/build-ui.mjs --prod)
A=$P/resources/app; rm -rf $A/ui $A/shared; cp "$R"/app/*.js "$R"/app/package.json $A/; cp -r "$R/app/shared" $A/; mkdir $A/ui; cp -r "$R"/app/ui/{index.html,assets,dist} $A/ui/; rm -f $A/ui/dist/*.map $P/licenses/JetBrains-OFL.txt
node "$R/tools/brand-exe.js" $P/UBOpen.exe "$R/branding/UBOpen.ico" $VER "UBOpen & Convert"
(cd $P && zip -qr -9 /tmp/payload.zip .); ls -la /tmp/payload.zip
