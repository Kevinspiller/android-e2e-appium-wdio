import productsData from '../data/productsData.json' with { type: 'json' }
import { expect } from '@wdio/globals'
import { $ } from '@wdio/globals'
import MenuScreen from '../screenObjects/menu.screen.js'
import CatalogScreen from '../screenObjects/catalog.screen.js'

describe('My Catalog application', () => {
    it('should display catalog screen', async () => {
        await MenuScreen.accessCatalogScreen();
        await expect($('//*[@text="Products"]')).toBeDisplayed();
    })
    
    it('should display product accessed information', async () => {
        await MenuScreen.accessCatalogScreen();
        await CatalogScreen.accessProduct(productsData.product1.name);
        await expect($('//*[@text="' + productsData.product1.name + '"]')).toBeDisplayed();
        await expect($('//*[@text="' + productsData.product1.price + '"]')).toBeDisplayed();
        await expect($(CatalogScreen.productColor.replace("{{color}}", productsData.product1.color))).toBeDisplayed();
    })

    it('checkout product successfully', async () => {
        await CatalogScreen.addProductToCart(productsData.product3.name, productsData.product3.color);
        await $('~cart badge').click();
        await expect($('~product label')).toHaveText(productsData.product3.name);
        await expect($('~product price')).toHaveText(productsData.product3.price);
        await expect($(`//android.view.ViewGroup[@content-desc="${productsData.product3.color} circle"]`)).toBeDisplayed();
    });

})