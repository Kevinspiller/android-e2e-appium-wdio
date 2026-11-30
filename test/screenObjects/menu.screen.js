class MenuScreen {

    constructor() {
        this.leftMenuButton = "~open menu";
        this.catalogButton = "~menu item catalog";
        this.webviewButton = "~menu item webview";
        this.qrcodescannerButton = "~menu item qr code scanner";
        this.geolocationButton = "~menu item geo location";
        this.drawingButton = "~menu item drawing";
        this.reportBugButton = "~menu item report a bug";
        this.aboutButton = "~menu item about";
        this.biometricsButton = "~menu item biometrics";
        this.loginButton = "~menu item log in";
        this.logoutButton = "//*[@text='Log Out']";
    }

    async accessLoginScreen() {

        await $(this.leftMenuButton).click();
        await $(this.loginButton).click();
    }

    async accessCatalogScreen() {
        await $(this.leftMenuButton).click();
        await $(this.catalogButton).click();
    }

    async accessWebViewScreen() {
        await $(this.leftMenuButton).click();
        await $(this.webviewButton).click();
    }

    async accessQRCodeScannerScreen() {
        await $(this.leftMenuButton).click();
        await $(this.qrcodescannerButton).click();
    }

    async accessGeolocationScreen() {
        await $(this.leftMenuButton).click();
        await $(this.geolocationButton).click();
    }

    async accessDrawingScreen() {
        await $(this.leftMenuButton).click();
        await $(this.drawingButton).click();
    }

    async accessReportBugScreen() {
        await $(this.leftMenuButton).click();
        await $(this.reportBugButton).click();
    }

    async accessAboutScreen() {
        await $(this.leftMenuButton).click();
        await $(this.aboutButton).click();
    }

    async accessBiometricsScreen() {
        await $(this.leftMenuButton).click();
        await $(this.biometricsButton).click();
    }

    async accessLogoutScreen() {
        await $(this.leftMenuButton).click();
        await $(this.logoutButton).click();
    }

}

export default new MenuScreen();