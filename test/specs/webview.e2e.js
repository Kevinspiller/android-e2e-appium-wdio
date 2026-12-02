import { expect } from '@wdio/globals'
import { $ } from '@wdio/globals'
import MenuScreen from '../screenObjects/menu.screen.js'

describe('My Webview application', () => {
    it('should open webview and display the correct page', async () => {
        await MenuScreen.accessWebViewScreen();
        await expect($('//android.widget.EditText[@content-desc="URL input field"]')).toBeDisplayed();
    })
})