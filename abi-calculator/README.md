# GTT ABI Calculator for Wound Care Nurses

Offline-first Android/WebView tool for bedside ABI calculation.

## Features
- No account or login required.
- Separate right and left ABI calculations.
- Uses the higher of DP/PT systolic pressure for each ankle and the higher brachial pressure as denominator.
- Requires both arm and both ankle artery readings before calculating.
- 2024 ACC/AHA ABI categories.
- Optional patient code and assessment date.
- Local saved history with open/update/delete.
- Persian/English interface.
- Print or save report as PDF.
- All records remain in local app storage; no backend or network submission.

## Build
```bash
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`

## Important
This is an educational calculation aid, not a diagnostic device or treatment recommendation. Validate against local protocols and qualified clinical judgement. Do not enter unnecessary patient identifiers. Android app data removal or uninstalling may erase locally stored records; export reports as required by organisational policy.
