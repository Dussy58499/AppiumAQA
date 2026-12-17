import { expect } from '@wdio/globals'
import LoginScreen from '../../screenobjects/login.screen'

describe('Native app: Login', () => {
    beforeEach(async () => {
        await LoginScreen.open()
    })

    it('should log in with valid credentials', async () => {
        await LoginScreen.login('test@webdriver.io', 'Test1234!')

        await expect(LoginScreen.alertTitle).toHaveText('Success')
        await expect(LoginScreen.alertMessage).toHaveText('You are logged in!')
        await LoginScreen.alertOkButton.click()
    })

    it('should show an error for an invalid email', async () => {
        await LoginScreen.login('not-an-email', 'Test1234!')

        await expect(LoginScreen.emailError).toBeDisplayed()
    })
})
