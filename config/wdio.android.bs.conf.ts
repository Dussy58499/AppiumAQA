import { config as androidConfig } from './wdio.android.conf'

/**
 * Android native app on BrowserStack App Automate.
 * Inherits runner, mocha, reporters and hooks from wdio.android.conf.ts;
 * replaces the local Appium service with the BrowserStack service.
 *
 *   $env:BROWSERSTACK_USERNAME="..."; $env:BROWSERSTACK_ACCESS_KEY="..."; npm run test:android:bs
 *
 * Optional env vars:
 *   APP_PATH   - local .apk to upload, or an already uploaded app id (bs://...)
 *   BS_DEVICE  - BrowserStack device name (default: Samsung Galaxy S23)
 *   BS_OS      - OS version (default: 13.0)
 *   BS_BUILD   - build name shown in the dashboard
 */
const user = process.env.BROWSERSTACK_USERNAME
const key = process.env.BROWSERSTACK_ACCESS_KEY
if (!user || !key) {
    throw new Error('Set BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY')
}

export const config: WebdriverIO.Config = {
    ...androidConfig,
    user,
    key,
    hostname: 'hub.browserstack.com',
    protocol: 'https',
    // base config sets 4723 for local Appium - must be overridden
    port: 443,
    // parallel sessions, limited by your BrowserStack plan
    maxInstances: 5,
    // replaces ['appium'] - no local Appium server is started
    services: [
        ['browserstack', {
            // uploads the apk and sets appium:app to the bs://... id automatically
            app: process.env.APP_PATH ?? './apps/android/wdio-demo.apk',
            browserstackLocal: false,
            testObservability: true,
        }],
    ],
    capabilities: [{
        platformName: 'android',
        'appium:automationName': 'UiAutomator2',
        'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
        'appium:autoGrantPermissions': true,
        'bstack:options': {
            deviceName: process.env.BS_DEVICE ?? 'Samsung Galaxy S23',
            osVersion: process.env.BS_OS ?? '13.0',
            projectName: 'AppiumAQA',
            buildName: process.env.BS_BUILD ?? `local-${new Date().toISOString().slice(0, 10)}`,
            debug: true,
            networkLogs: true,
        },
    }],
}
