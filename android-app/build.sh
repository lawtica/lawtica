#!/usr/bin/env bash
# Build signed Lawtica APK without Gradle: aapt2 + javac + d8 + zipalign + apksigner.
# Requires: JDK 17 (JAVA_HOME or java on PATH) and Android SDK build-tools 34 + platform 34
# (ANDROID_HOME or ./toolchain/sdk). Signing key lives in ./signing (never commit it).
set -euo pipefail
cd "$(dirname "$0")"

JAVA_HOME="${JAVA_HOME:-$PWD/toolchain/jdk}"
export JAVA_HOME
export PATH="$JAVA_HOME/bin:$PATH"
SDK="${ANDROID_HOME:-$PWD/toolchain/sdk}"
BT="$SDK/build-tools/34.0.0"
ANDROID_JAR="$SDK/platforms/android-34/android.jar"
OUT="${1:-$PWD/lawtica.apk}"

# Refresh bundled site from the website repo when present.
SITE=""
[ -d ../lawtica-site ] && SITE=../lawtica-site
[ -f ../index.html ] && SITE=..
if [ -n "$SITE" ]; then
  rm -rf assets/www && mkdir -p assets/www
  cp -r "$SITE/index.html" "$SITE/css" "$SITE/js" "$SITE/assets" assets/www/
fi
# Inject the app-only game (never on the website)
if [ -f game/game.js ]; then
  cp game/game.js assets/www/js/game.js
  python3 - <<'PYEOF'
import re
p='assets/www/index.html';s=open(p).read()
s=s.replace('<a href="#/characters" data-v="characters" onclick="show(\'characters\')">شخصیت‌ها</a>',
 '<a href="#/characters" data-v="characters" onclick="show(\'characters\')">شخصیت‌ها</a>\n    <a href="#/game" data-v="game" onclick="show(\'game\')">🎮 بازی دادگاه لاوتیکا</a>')
s=s.replace('<a href="#/articles" onclick="show(\'articles\')"><span class="dock-ic"><span class="lx-ic"><svg aria-hidden="true"><use href="#i-news"/></svg></span></span>مقاله</a>',
 '<a href="#/game" onclick="show(\'game\')"><span class="dock-ic"><span class="lx-ic"><svg aria-hidden="true"><use href="#i-game"/></svg></span></span>بازی</a>')
s=s.replace("onclick=\"location.href='download/lawtica.apk'\"", "onclick=\"show('game')\"")
s=s.replace('فقط در اپ اندروید','همین حالا داخل اپ بازی کن')
banner='<a href="#/game" onclick="show(\'game\')" style="display:flex;align-items:center;gap:14px;margin:22px auto 4px;max-width:680px;padding:20px;border-radius:26px;text-decoration:none;color:#fff;background:linear-gradient(135deg,#f5c542,#785CE4 60%,#3b2a8f);box-shadow:0 20px 50px rgba(120,92,228,.55);border:1px solid rgba(255,230,160,.7)"><span class="lx-ic" style="width:58px;height:58px"><svg aria-hidden="true" style="width:32px;height:32px"><use href="#i-game"/></svg></span><span style="flex:1;text-align:right;display:flex;flex-direction:column;gap:3px"><b style="font-size:1.3rem">بازی دادگاه لاوتیکا</b><small style="opacity:.92">پرونده شانسی، نقش شانسی، قاضی با شخصیت و ۶ پایان متفاوت؛ همین حالا بازی کن!</small></span><span style="background:#101C2C;color:#f5c542;font-weight:900;padding:11px 18px;border-radius:16px;white-space:nowrap">شروع بازی</span></a>'
s=s.replace('<div class="ticker"', banner+'<div class="ticker"',1)
s=s.replace('</body>','<script src="js/game.js"></script>\n</body>')
open(p,'w').write(s)
PYEOF
fi

mkdir -p build/classes build/dex signing
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/unsigned.apk -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml -A assets \
  --min-sdk-version 24 --target-sdk-version 34 build/res.zip

javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$ANDROID_JAR" \
  -d build/classes src/ir/lawtica/app/MainActivity.java
"$BT/d8" --lib "$ANDROID_JAR" --min-api 24 --output build/dex build/classes/ir/lawtica/app/*.class

cp build/unsigned.apk build/with-dex.apk
(cd build/dex && zip -q ../with-dex.apk classes.dex)
"$BT/zipalign" -f 4 build/with-dex.apk build/aligned.apk

if [ ! -f signing/lawtica.keystore ]; then
  if [ -z "${KEYSTORE_PASSWORD:-}" ]; then
    KEYSTORE_PASSWORD="$(head -c 24 /dev/urandom | base64 | tr -d '/+=' )"
    printf '%s' "$KEYSTORE_PASSWORD" > signing/keystore.pass
    chmod 600 signing/keystore.pass
  fi
  keytool -genkeypair -keystore signing/lawtica.keystore -alias lawtica \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KEYSTORE_PASSWORD" -keypass "$KEYSTORE_PASSWORD" \
    -dname "CN=Lawtica, O=Lawtica, C=IR" >/dev/null 2>&1
  chmod 600 signing/lawtica.keystore
fi
PASS="${KEYSTORE_PASSWORD:-$(cat signing/keystore.pass)}"
"$BT/apksigner" sign --ks signing/lawtica.keystore --ks-key-alias lawtica \
  --ks-pass "pass:$PASS" --key-pass "pass:$PASS" \
  --out "$OUT" build/aligned.apk
"$BT/apksigner" verify "$OUT"
echo "APK: $OUT ($(du -h "$OUT" | cut -f1))"
