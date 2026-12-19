# AppiumAQA

Mobile E2E tests for an Android native app, built with **WebdriverIO 10**, **Appium 3** (UiAutomator2), **Mocha** and **TypeScript**.
Tests can run on an Android emulator, a real device connected via USB, or real devices in **BrowserStack App Automate**.

## Project structure

```
config/
  wdio.conf.ts                 # base config: runner, mocha, reporters, hooks, local Appium service
  wdio.android.conf.ts         # Android app on an emulator (extends base)
  wdio.android.device.conf.ts  # Android app on a real USB device (extends android)
  wdio.android.bs.conf.ts      # Android app on BrowserStack (extends android)
test/
  screenobjects/               # Screen Object classes (locators + actions per screen)
  specs/                       # test specs
apps/android/                  # .apk under test (git-ignored, add it yourself)
.env.sample                    # template for local settings and credentials
```

Tests follow the [Page Object pattern](https://webdriver.io/docs/pageobjects): locators and actions live in
`test/screenobjects`, specs only describe the scenario and assertions.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- Java JDK, with `JAVA_HOME` set
- [Android Studio](https://developer.android.com/studio), with `ANDROID_HOME` set and `platform-tools` (`adb`) on `PATH`
- For an emulator: an AVD created in Android Studio (virtualization enabled in BIOS)

Appium and the UiAutomator2 driver are installed as project dependencies, no global install needed.

## Setup

```powershell
git clone <repo-url>
cd AppiumAQA
npm install
Copy-Item .env.sample .env      # then fill in your values
```

Put the app under test at `apps/android/wdio-demo.apk`. This project uses the
[WebdriverIO native demo app](https://github.com/webdriverio/native-demo-app/releases);
to test another app, change the path (`APP_PATH`) and `appium:appWaitActivity` in `config/wdio.android.conf.ts`.

## Configuration (`.env`)

`.env` is loaded automatically by the wdio CLI and is git-ignored, never commit it. `.env.sample` lists every variable:

| Variable | Used by | Description |
|---|---|---|
| `APP_PATH` | device, BrowserStack | Path to the `.apk`, or an uploaded BrowserStack app id (`bs://...`). Default: `./apps/android/wdio-demo.apk` |
| `DEVICE_UDID` | device | **Required.** Device id from `adb devices` |
| `DEVICE_NAME` | device | Optional device name |
| `PLATFORM_VERSION` | device | Optional Android version, e.g. `13` |
| `BROWSERSTACK_USERNAME` | BrowserStack | **Required.** From BrowserStack App Automate → Access Key |
| `BROWSERSTACK_ACCESS_KEY` | BrowserStack | **Required.** |
| `BS_DEVICE` | BrowserStack | Device name. Default: `Samsung Galaxy S23` |
| `BS_OS` | BrowserStack | OS version. Default: `13.0` |
| `BS_BUILD` | BrowserStack | Build name shown in the dashboard. Default: `local-<date>` |

## Running tests

### Emulator

Start an emulator from Android Studio (check it with `adb devices`), then:

```powershell
npm run test:android
```

### Real device (USB)

1. On the phone enable **Developer options** and **USB debugging** (some brands also need "Install via USB").
2. Connect it, unlock it and accept the RSA prompt.
3. Run `adb devices`: the device must show as `device`, not `unauthorized`.
4. Put its id into `.env` as `DEVICE_UDID`.

```powershell
npm run test:android:device
```

The local Appium server is started automatically by `@wdio/appium-service`.

### BrowserStack

1. Put `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY` into `.env`.
2. Optionally set `BS_DEVICE` / `BS_OS` (see the [device list](https://www.browserstack.com/list-of-browsers-and-platforms/app_automate)).

```powershell
npm run test:android:bs
```

The BrowserStack service uploads the `.apk` and starts the sessions on BrowserStack, so no local Appium server is used.
Results, video and logs are in the [App Automate dashboard](https://app-automate.browserstack.com/).
Parallel sessions are set by `maxInstances` in `config/wdio.android.bs.conf.ts` (default 5, limited by your plan).

### Run a single spec

```powershell
npm run test:android -- --spec ./test/specs/login.app.ts
```

## Appium Inspector

To find element locators:

```powershell
npm run inspector
```

Then open the Inspector UI that the plugin serves (the URL is printed in the console) and start a session with the same capabilities as in the config.

## Reports

- Console output: `spec` reporter.
- [Allure](https://allurereport.org/) report: each run writes raw results to `allure-results/`
  (the folder is cleared at the start of every run, so it holds only the latest run).
  The Allure CLI is a dev dependency (`allure-commandline`, needs Java), no global install needed.

  | Command | What it does |
  |---|---|
  | `npm run allure:serve` | Builds a temporary report and opens it in the browser (quickest) |
  | `npm run allure:generate` | Builds a static report into `allure-report/` (to keep or share, e.g. from CI) |
  | `npm run allure:open` | Opens the report built by `allure:generate` |

- A screenshot is taken for every failed test and attached to it in the Allure report.
- The report's "Environment" widget shows the platform and the npm script that started the run.

## Git-ignored output

`node_modules/`, `apps/`, `.env`, `allure-results/`, `allure-report/`, `*.log`, and the BrowserStack service output
(`log/`, `logs/`, `browserstack.err`, `local.log`).
