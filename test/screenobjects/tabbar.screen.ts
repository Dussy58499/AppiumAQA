import Screen from './screen'

/**
 * Bottom tab bar, shared by every screen of the app.
 */
class TabBar extends Screen {
    get home () { return this.byA11y('Home') }
    get webview () { return this.byA11y('Webview') }
    get login () { return this.byA11y('Login') }
    get forms () { return this.byA11y('Forms') }
    get swipe () { return this.byA11y('Swipe') }
    get drag () { return this.byA11y('Drag') }

    async waitForTabBarShown () {
        await this.home.waitForDisplayed({ timeout: 30000 })
    }

    async openHome () { await this.home.click() }
    async openWebview () { await this.webview.click() }
    async openLogin () { await this.login.click() }
    async openForms () { await this.forms.click() }
    async openSwipe () { await this.swipe.click() }
    async openDrag () { await this.drag.click() }
}

export default new TabBar()
