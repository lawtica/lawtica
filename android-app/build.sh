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
