#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
sdk="${ANDROID_HOME:?Set ANDROID_HOME}"
tools="$sdk/build-tools/35.0.0"
jar="$sdk/platforms/android-35/android.jar"
mkdir -p res/drawable build/classes build/out
cp ../academy-192.png res/drawable/academy.png
"$tools/aapt2" compile --dir res -o build/res.zip
"$tools/aapt2" link -o build/app.apk --manifest AndroidManifest.xml -A assets -I "$jar" build/res.zip
javac --release 8 -cp "$jar" -d build/classes src/ug/techfix/academy/*.java
"$tools/d8" --min-api 26 --lib "$jar" --output build/out build/classes/ug/techfix/academy/*.class
(cd build/out && zip -q -0 ../app.apk classes.dex)
"$tools/zipalign" -f 4 build/app.apk build/aligned.apk
keytool -genkeypair -keystore build/test.jks -storepass android -keypass android -alias test -keyalg RSA -keysize 2048 -validity 365 -dname 'CN=Academy Test Build' -noprompt
"$tools/apksigner" sign --ks build/test.jks --ks-pass pass:android --out build/MosesTechFix-Academy-test.apk build/aligned.apk
"$tools/apksigner" verify --verbose build/MosesTechFix-Academy-test.apk
