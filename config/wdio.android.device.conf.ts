import { join } from 'node:path'
import { config as androidConfig } from './wdio.android.conf'

/**
 * Real Android device connected via USB.
 * Inherits everything from wdio.android.conf.ts and only pins the device.
 *
 * Prerequisites: USB debugging enabled, device listed as "device" in `adb devices`.
 *
 *   $env:DEVICE_UDID="R58M123ABC"; npm run test:android:device
 *
 * Optional env vars: DEVICE_NAME, PLATFORM_VERSION, APP_PATH
 */
const udid = process.env.DEVICE_UDID
if (!udid) {
    throw new Error('Set DEVICE_UDID to the device id shown by `adb devices`')
}

const baseCaps = (androidConfig.capabilities as WebdriverIO.Capabilities[])[0]

export const config: WebdriverIO.Config = {
    ...androidConfig,
    capabilities: [{
        ...baseCaps,
        'appium:deviceName': process.env.DEVICE_NAME ?? 'Android Device',
        // targets this exact device, even if an emulator is also running
        'appium:udid': udid,
        ...(process.env.PLATFORM_VERSION && { 'appium:platformVersion': process.env.PLATFORM_VERSION }),
        'appium:app': join(process.cwd(), process.env.APP_PATH ?? './apps/android/wdio-demo.apk'),
    }],
}
