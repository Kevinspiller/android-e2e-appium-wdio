class MenuScreen {

    constructor() {
        this.leftMenuButton = "~open menu";
        this.catalogButton = "~menu item catalog";
        this.loginButton = "~menu item log in";
        this.logoutButton = "~menu item log out";
        this.logoutConfirmButton = "id=android:id/button1";
        this.webviewButton = "~menu item webview";
    }

    async openMenu() {
        await $(this.leftMenuButton).click();
        const menuOpened = await $(this.catalogButton).waitForDisplayed({ timeout: 3000 }).catch(() => false);
        if (!menuOpened) {
            await $(this.leftMenuButton).click(); // second try to open the menu if it was not opened in the first attempt
            await $(this.catalogButton).waitForDisplayed({ timeout: 5000 });
        }
    }

    async accessLoginScreen() {
        await this.openMenu();
        await $(this.loginButton).click();
    }

    async accessCatalogScreen() {
        await this.openMenu();
        await $(this.catalogButton).click();
    }

    async accessWebViewScreen() {
        await this.openMenu();
        await $(this.webviewButton).click();
    }

    async accessLogoutScreen() {
        await this.openMenu();
        await $(this.logoutButton).click();
        await $(this.logoutConfirmButton).click();
    }

}

export default new MenuScreen();