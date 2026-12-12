# Android-Intelligents
Professional Android Intelligents

Android Intelligents is a responsive web/PWA and native Android app with a focused Android intelligence briefing.

## Web and PWA

Open `index.html` locally or enable GitHub Pages for the repository. The site works offline after its first load.

## Android app

The Android project wraps the local PWA in a Kotlin WebView and produces a debug APK.

```bash
./gradlew assembleDebug
```

The APK is written to `app/build/outputs/apk/debug/app-debug.apk`.
