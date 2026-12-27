# COUTURE D'OR — Native Android App (Capacitor) & Luxury PWA

Mobile-first luxury fashion event application built with **React + TypeScript + Tailwind CSS + Capacitor Android**.

## Native Android Features Included
- **Package ID**: `com.couturedor.app`
- **Hardware Back Button**: Closes modals/drawers first, then navigates screen history naturally before exiting.
- **Haptic Feedback**: Native `@capacitor/haptics` pulses on voting, liking, registration confirmation, and navigation taps.
- **Native Share Sheet**: Uses `@capacitor/share` on Android for contestant profiles.
- **Dark Obsidian Status Bar & Gold Crest Splash Screen**: Configured via `capacitor.config.ts`.
- **Interactive Video Music Selector**: 5 real Web Audio API runway soundtracks + custom local audio upload + volume & mute controls.

## Download Ready Android APK from GitHub Actions
1. Sync/push this project to GitHub using the **GitHub** button.
2. Open your repository's **Actions** tab.
3. Run or open **Build COUTURE D'OR Android APK**.
4. Download **`COUTURE-DOR-Android-Debug-APK`** (`app-debug.apk`) and install directly on any Android phone!
5. A Play Store bundle (**`COUTURE-DOR-PlayStore-AAB`**) is also generated when Gradle release build completes.

## Open in Android Studio Locally
```bash
npm install
npm run cap:sync
npm run android:open
```
