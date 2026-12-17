import Screen from './screen'
import TabBar from './tabbar.screen'

/**
 * Login screen of the WebdriverIO native demo app.
 * Locators come from accessibility ids (content-desc), found with Appium Inspector.
 */
class LoginScreen extends Screen {
    get loginContainerButton () { return this.byA11y('button-login-container') }
    get inputEmail () { return this.byA11y('input-email') }
    get inputPassword () { return this.byA11y('input-password') }
    get btnLogin () { return this.byA11y('button-LOGIN') }
    get emailError () { return this.byText('Please enter a valid email address') }

    async open () {
        await TabBar.waitForTabBarShown()
        await TabBar.openLogin()
        await this.loginContainerButton.click()
    }

    async login (email: string, password: string) {
        await this.inputEmail.setValue(email)
        await this.inputPassword.setValue(password)
        await this.hideKeyboard()
        await this.btnLogin.click()
    }
}

export default new LoginScreen()
