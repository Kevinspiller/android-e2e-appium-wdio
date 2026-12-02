import userData from '../data/userData.json' with { type: 'json' }
import { expect } from '@wdio/globals'
import { $ } from '@wdio/globals'
import MenuScreen from '../screenObjects/menu.screen.js'
import LoginScreen from '../screenObjects/login.screen.js'


describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await MenuScreen.accessLoginScreen();
        await LoginScreen.fillLoginForm(userData.userSuccess.username, userData.userSuccess.password);
        await MenuScreen.accessLoginScreen();
        await expect($('//android.widget.TextView[@text="No Items"]')).toBeDisplayed();
    })
    it('should display error message with invalid credentials', async () => {
        await MenuScreen.accessLoginScreen();
        await LoginScreen.fillLoginForm(userData.userFail.username, userData.userFail.password);
        await expect($(LoginScreen.errorMessage)).toHaveText('Provided credentials do not match any user in this service.');
    })
    it('should display error message with user locked out', async () => {
        await MenuScreen.accessLoginScreen();
        await LoginScreen.fillLoginForm(userData.userLockedOut.username, userData.userLockedOut.password);
        await expect($(LoginScreen.errorMessage)).toHaveText('Sorry, this user has been locked out.');
    })
    it('should logout successfully', async () => {
        await MenuScreen.accessLoginScreen();
        await LoginScreen.fillLoginForm(userData.userSuccess.username, userData.userSuccess.password);
        await MenuScreen.accessLogoutScreen();
        await expect($('id=android:id/alertTitle')).toHaveText('You are successfully logged out.');

    });
})
