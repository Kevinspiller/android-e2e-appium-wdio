class CatalogScreen {

    constructor() {
        this.productName = "//*[@text='{{name}}']";
        this.productPrice = "~product price";
        this.productColor = "~{{color}} circle";
        this.productQuantity = "~counter plus button"
        this.productAddToCartButton = "~Add To Cart button";
    }

    async accessProduct(name) {
        await $(this.productName.replace("{{name}}", name)).click();
    }

}


export default new CatalogScreen();