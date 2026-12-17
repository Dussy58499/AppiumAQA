import Screen from './screen'
import TabBar from './tabbar.screen'

/**
 * Home screen of the WebdriverIO native demo app.
 */
class HomeScreen extends Screen {
    get screen () { return this.byA11y('Home-screen') }

    async open () {
        await TabBar.waitForTabBarShown()
        await TabBar.openHome()
        await this.waitForIsShown()
    }

    async waitForIsShown (isShown = true) {
        await this.screen.waitForDisplayed({ reverse: !isShown })
    }
}

export default new HomeScreen()
