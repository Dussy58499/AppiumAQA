import { $, driver } from '@wdio/globals'

/**
 * Base class for native app screens: shared helpers for all screen objects.
 */
export default class Screen {
    protected el(selector: string) {
        return $(selector)
    }

    /** Native accessibility id selector (content-desc on Android) */
    protected byA11y(id: string) {
        return $(`~${id}`)
    }

    /** UiAutomator text selector */
    protected byText(text: string) {
        return $(`android=new UiSelector().text("${text}")`)
    }

    async tap(selector: string) {
        const elem = await this.el(selector)
        await elem.waitForDisplayed()
        await elem.click()
    }

    async hideKeyboard() {
        if (await driver.isKeyboardShown()) {
            await driver.hideKeyboard()
        }
    }

    async pressBack() {
        await driver.back()
    }
}
