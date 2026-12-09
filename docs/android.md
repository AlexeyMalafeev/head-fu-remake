# Android app

Install the APK attached to the latest GitHub release and tap the opening artwork to enter the menu. The app runs in landscape, supports the same moves and stories as the browser game, and stores its own settings and unlocks. [Download and installation](../README.md#android)

## What the app packages

The Android activity opens a WebView, an embedded browser, at `file:///android_asset/index.html?android`. The query flag selects the tap-to-start artwork and enables the **Touch Controls** setting in **Options**. The app remembers whether to place both players’ buttons below the arena (default) or over it. JavaScript and local storage are enabled. The game logic, synthesized audio and ending illustrations all run from the files installed with the app. The web page can fetch its display fonts when online.

Before building, Gradle’s `syncWebAssets` task copies the shared game into the app’s generated assets directory.

| Source | Used for |
|---|---|
| `index.html` | Game page and script load order |
| `js/**` | Shared game code and both languages |
| `assets/android-splash.webp` | Android opening artwork |
| `assets/endings/*.webp` | Full-size endings and Gallery thumbnails |

Edit the source files at the repository root. If a new asset falls outside these patterns, add it to the sync task. Launcher artwork and app resources live in the native project. The build targets Android SDK 34 and supports devices from API level 23. [Gradle configuration](../android/app/build.gradle) · [App manifest](../android/app/src/main/AndroidManifest.xml)

## Controls and app switching

The activity uses landscape orientation, hides the system bars and keeps the screen awake during play. Android Back sends the game an Escape press. It pauses an active fight, goes back on screens that handle Escape, and sends the app to the background from the title screen. Volume keys control media volume even between sounds.

When a fight is interrupted by switching apps, the game clears held controls and pauses the active fight. The activity also suspends the WebView and its timers. Returning restores the view. Choose **Resume** to continue a paused fight. [Activity lifecycle](../android/app/src/main/java/com/headfucl/game/MainActivity.java) · [Page visibility](../js/main.js)

For the JDK and SDK setup, build command, APK location and device installation, use the [Android build instructions](../AGENTS.md#building-and-installing-the-android-app). The [device setup notes](../AGENTS.md#android-tools-on-the-development-mac) cover ADB and emulator discovery.
