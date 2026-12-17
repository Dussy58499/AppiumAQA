import { expect } from '@wdio/globals'
import screens from '../screenobjects/all.screen'

const { loginScreen, alertScreen } = screens

describe('Native app: Login', () => {
    beforeEach(async () => {
        await loginScreen.open()
    })

    it('should log in with valid credentials', async () => {
        await loginScreen.login('test@webdriver.io', 'Test1234!')

        await expect(alertScreen.title).toHaveText('Success')
        await expect(alertScreen.message).toHaveText('You are logged in!')
        await alertScreen.accept()
    })

    it('should show an error for an invalid email', async () => {
        await loginScreen.login('not-an-email', 'Test1234!')

        await expect(loginScreen.emailError).toBeDisplayed()
    })
})
