# Android E2E Tests · Appium + WebdriverIO

![Appium](https://img.shields.io/badge/Appium-UiAutomator2-662D91?logo=appium)
![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10-EA5906?logo=webdriverio)
![Mocha](https://img.shields.io/badge/Mocha-BDD-8D6748?logo=mocha)
![Android](https://img.shields.io/badge/Android-15-3DDC84?logo=android)

End-to-end mobile test automation for an Android app, built with **Appium** and **WebdriverIO**. The tests run against [Sauce Labs' My Demo App (React Native)](https://github.com/saucelabs/my-demo-app-rn), a public demo app made for practicing mobile automation, and are organized with the **Screen Object** pattern.

## 🧰 Stack

| Layer | Tools |
|---|---|
| Automation | Appium (UiAutomator2 driver), WebdriverIO 10 |
| Test runner | Mocha (BDD) with WDIO spec reporter |
| Language | JavaScript (ES modules) |
| Device | Android emulator — Pixel 8, API 35 (Android 15) |

## ✅ Test scenarios

**Login** — [`login.e2e.js`](test/specs/login.e2e.js)
- Logs in with valid credentials
- Shows an error message with invalid credentials
- Shows an error message for a locked-out user

**Catalog** — [`catalog.e2e.js`](test/specs/catalog.e2e.js)
- Displays the catalog screen
- Displays the selected product's name, price and color

Before each test, the app data is cleared and the app is relaunched (`mobile: clearApp` + `activateApp`), so every test starts from a clean state and doesn't depend on the previous one.

## 🗂 Project structure

```
app/
  └── Android-MyDemoAppRN.1.0.0.build-130.apk  → app under test
test/
  ├── specs/            → test files (login, catalog)
  ├── screenObjects/    → Screen Objects: locators and actions per screen
  │   ├── menu.screen.js
  │   ├── login.screen.js
  │   └── catalog.screen.js
  └── data/             → test data (users and products) in JSON
wdio.conf.js            → capabilities, Appium service and Mocha config
```

### Design choices

- **Screen Object pattern** — each screen keeps its locators and actions in one class, so a UI change is fixed in one place instead of in every test.
- **Accessibility IDs first** — locators use `~accessibility id` whenever the app exposes one, falling back to XPath only where needed. They are more stable and faster than XPath.
- **Data outside the tests** — users and products live in `test/data/*.json`, so new scenarios can reuse them without hardcoding values.
- **Test isolation** — clearing app data before each test avoids flaky results caused by a leftover session or cart.

## 📦 Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Android Studio](https://developer.android.com/studio) with an emulator matching the capabilities (Pixel 8, API 35) — or update `wdio.conf.js` to your own device
- Appium 2: `npm install -g appium`
- `ANDROID_HOME` / `ANDROID_SDK_ROOT` environment variables set

## 🚀 Running the tests

```bash
git clone https://github.com/Kevinspiller/android-e2e-appium-wdio.git
cd android-e2e-appium-wdio
npm install
```

> **Before the first run:** the `appium:app` capability in `wdio.conf.js` points to the APK with an absolute path. Update it to the location of `app/Android-MyDemoAppRN.1.0.0.build-130.apk` on your machine.

Start the emulator, then:

```bash
# Run all tests (the Appium server is started automatically by @wdio/appium-service)
npm run wdio

# Run a single spec
npx wdio run ./wdio.conf.js --spec test/specs/login.e2e.js
```

## 🧭 Next steps

- [ ] Add-to-cart and checkout scenarios
- [ ] Use a relative path for the APK so the project runs on any machine without changes
- [ ] Screenshots on failure and an Allure report
- [ ] Run the suite on GitHub Actions with an Android emulator
