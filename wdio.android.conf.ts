import { join } from 'node:path'
import { config as baseConfig } from './wdio.conf'

/**
 * Android native app config.
 * Takes everything from wdio.conf.ts (runner, mocha, reporters, appium service, hooks)
 * and only overrides what is Android-app specific.
 *
 * Override defaults with env vars, e.g.:
 *   APP_PATH=./apps/android/my.apk DEVICE_NAME=emulator-5554 npm run test:android
 */
export const config: WebdriverIO.Config = {
    ...baseConfig,
    specs: ['./test/specs/app/**/*.ts'],
    // one device = one session at a time
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Android Emulator',
        // path to the .apk; Appium installs it on the device before the session
        'appium:app': join(process.cwd(), './apps/android/wdio-demo.apk'),
        // the app's main activity; change it (or remove the line) for another app
        'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
        'appium:autoGrantPermissions': true,
        // reinstall/reset app data for each session
        'appium:noReset': false,
        'appium:newCommandTimeout': 240,
    }],
}
