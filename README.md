# Workout Tracker — 6-Day PPL (Smith Machine & Barbell Focus)

A glassmorphic dark-themed workout tracker built with **Tauri 2.0 + React + TypeScript + Zustand**. Runs cross-platform (desktop + Android) without needing Android Studio.

## Features

- **6-Day PPL Program** (Push A, Pull A, Legs A, Push B, Pull B, Legs B)
- Single-page view: open the app → see today's workout → check off sets as you go
- **Glassmorphic dark theme** with purple/blue/pink gradient accents
- Per-set weight/reps input + completion checkboxes
- Progress bar that fills as you complete sets
- Local persistence (your data stays on your device)
- No heavy IDEs required — just Node.js, Rust, and the Android SDK command-line tools

---

## Project Structure

```
workout_tracker/
├── src/                    # React frontend
│   ├── App.tsx             # Single-page workout tracker
│   ├── main.tsx            # Entry point
│   ├── data/program.ts     # 6-day PPL program data
│   ├── hooks/useWorkoutStore.ts  # Zustand store with persistence
│   ├── styles/globals.css  # Glassmorphic theme CSS
│   ├── types/workout.ts    # TypeScript interfaces
│   └── utils/format.ts     # Formatting utilities
├── src-tauri/              # Tauri Rust backend
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── src/
│       ├── lib.rs          # Tauri entry point
│       └── main.rs         # Rust main
├── package.json            # npm dependencies
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite config
└── README.md               # This file
```

---

## Prerequisites

You need these installed on your machine:

| Tool | Purpose | How to Install |
|------|---------|----------------|
| **Node.js** | Run the frontend dev server / build | https://nodejs.org/ |
| **npm** | Package manager (comes with Node) | Comes with Node.js |
| **Rust** | Tauri backend | https://rustup.rs/ |
| **Tauri CLI** | Build & bundle the app | `cargo install tauri-cli` |
| **Android SDK** (command-line tools only) | Build Android APKs | See below |

### Android SDK (no Android Studio needed)

You don't need to install the full Android Studio IDE. Just the command-line tools:

```bash
# 1. Create SDK directory
mkdir -p ~/android-sdk/cmdline-tools

# 2. Download command-line tools
cd ~/android-sdk/cmdline-tools
curl -O https://dl.google.com/android/repository/commandlinetools-mac-11076708_latest.zip
unzip commandlinetools-mac-11076708_latest.zip
mv cmdline-tools latest
rm commandlinetools-mac-11076708_latest.zip

# 3. Set environment variables (add to your ~/.zshrc or ~/.bash_profile)
export ANDROID_HOME=~/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools

# 4. Accept licenses and install components
yes | sdkmanager --licenses
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0" "ndk;26.1.10909125"

# 5. Add Rust Android targets
rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
```

> **Tip:** Use Java 21 for Gradle (not Java 27). If you have multiple JDKs, set `JAVA_HOME` to Java 21 before building.

---

## Development (Desktop)

Run the app in desktop mode with hot reload:

```bash
cd /Users/gautamsingh/Desktop/workout_tracker
source "$HOME/.cargo/env"
cargo tauri dev
```

This starts the Vite dev server and opens the Tauri window. Changes to `src/` files reload automatically.

## Building for Desktop

```bash
cargo tauri build
```

Output: `src-tauri/target/release/bundle/macos/WorkoutTracker.app` (macOS)

## Building for Android (APK)

```bash
cd /Users/gautamsingh/Desktop/workout_tracker
export JAVA_HOME=/opt/homebrew/Cellar/openjdk@21/21.0.12.1/libexec/openjdk.jdk/Contents/Home
export ANDROID_HOME=~/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools
export ANDROID_NDK_ROOT=$ANDROID_HOME/ndk/26.1.10909125
export CARGO_TARGET_AARCH64_LINUX_ANDROID_LINKER=$ANDROID_NDK_ROOT/toolchains/llvm/prebuilt/darwin-x86_64/bin/aarch64-linux-android30-clang
source "$HOME/.cargo/env"
cargo tauri android build
```

The unsigned APK will be at:
```
src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-unsigned.apk
```

### Sign the APK (for installation on device)

```bash
# Generate a debug keystore if you don't have one
keytool -genkey -v -keystore ~/.android/debug.keystore -alias androiddebugkey \
  -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android \
  -dname "CN=Android Debug,O=Android,C=US"

# Sign the APK
~/android-sdk/build-tools/36.0.0/apksigner sign \
  --ks ~/.android/debug.keystore \
  --ks-key-alias androiddebugkey \
  --ks-pass pass:android \
  --key-pass pass:android \
  --out app-signed.apk \
  src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-unsigned.apk
```

### Install on Android Device

```bash
# Connect your phone with USB debugging enabled
adb devices

# Install
adb install -r app-signed.apk

# Launch
adb shell am start -n com.gautamsingh.workouttracker/com.gautamsingh.workouttracker.MainActivity
```

> **Note:** The app is unsigned by default. Sign it (above) if you want it to appear properly in your app drawer. On rooted devices, unsigned APKs may install but not show in the launcher.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + TypeScript + Vite |
| State | Zustand with `persist` middleware (localStorage) |
| Backend | Tauri 2.0 (Rust) |
| Styling | Custom CSS (glassmorphic dark theme, no CSS framework) |
| Mobile | Tauri 2.0 + Android WebView |

---

## License

MIT — build it, modify it, ship it.