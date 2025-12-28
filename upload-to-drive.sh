#!/bin/bash

set -e

echo "👉 Building Android release APK..."

cd android
./gradlew assembleRelease
cd ..

APK_PATH="android/app/build/outputs/apk/release/app-release.apk"
FILE_ID="1cGw-NXaufBopJiVyo3msg0uGmw4nfys3"

echo "👉 Updating APK on Google Drive..."
gdrive files update "$FILE_ID" "$APK_PATH"

echo "🔥 DONE: Latest APK uploaded successfully with SAME Drive link!"
