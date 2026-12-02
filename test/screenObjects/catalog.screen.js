class CatalogScreen {

    constructor() {
        this.productName = "//*[@text='{{name}}']";
        this.productPrice = "~product price";
        this.productColor = "~{{color}} circle";
        this.productQuantity = "~counter plus button"
        this.productAddToCartButton = 'android=new UiSelector().description("Add To Cart button")';
    }

    async accessProduct(name) {
        await $(
            `android=new UiScrollable(new UiSelector().scrollable(true))` +
            `.scrollIntoView(new UiSelector().text("${name}"))`
        );
        await driver.pause(800); // espera a inércia da rolagem terminar
        await $(`android=new UiSelector().text("${name}")`).click();
    }

    productColorInRow(name, color) {
        return `//*[@content-desc="product row"][.//*[@text="${name}"]]//*[@content-desc="${color} circle"]`;
    }

    async addProductToCart(name, color) {
        await this.accessProduct(name);
        await $(this.productColor.replace("{{color}}", color)).click();
        await $(this.productAddToCartButton).click();
    }

}


export default new CatalogScreen();