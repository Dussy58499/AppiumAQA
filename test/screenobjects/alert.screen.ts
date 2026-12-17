import Screen from './screen'

/**
 * Native Android alert dialog, can appear on top of any screen.
 */
class AlertScreen extends Screen {
    get title () { return this.el('id=com.wdiodemoapp:id/alert_title') }
    get message () { return this.el('id=android:id/message') }
    get okButton () { return this.el('id=android:id/button1') }

    async waitForIsShown (isShown = true) {
        await this.title.waitForDisplayed({ timeout: 10000, reverse: !isShown })
    }

    async accept () {
        await this.okButton.click()
    }
}

export default new AlertScreen()
