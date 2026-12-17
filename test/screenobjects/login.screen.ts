import Screen from './screen'

/**
 * Login screen of the WebdriverIO native demo app.
 * Locators come from accessibility ids (content-desc), found with Appium Inspector.
 */
class LoginScreen extends Screen {
    get tabBarLogin () { return this.byA11y('Login') }
    get loginContainerButton () { return this.byA11y('button-login-container') }
    get inputEmail () { return this.byA11y('input-email') }
    get inputPassword () { return this.byA11y('input-password') }
    get btnLogin () { return this.byA11y('button-LOGIN') }
    get emailError () { return this.byText('Please enter a valid email address') }

    get alertTitle () { return this.el('id=com.wdiodemoapp:id/alert_title') }
    get alertMessage () { return this.el('id=android:id/message') }
    get alertOkButton () { return this.el('id=android:id/button1') }

    async open () {
        await this.tabBarLogin.waitForDisplayed({ timeout: 30000 })
        await this.tabBarLogin.click()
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
