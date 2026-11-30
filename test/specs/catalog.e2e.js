import productsData from '../data/productsData.json' with { type: 'json' }
import { expect } from '@wdio/globals'
import { $ } from '@wdio/globals'
import MenuScreen from '../screenObjects/menu.screen.js'
import CatalogScreen from '../screenObjects/catalog.screen.js'

const APP_ID = 'com.saucelabs.mydemoapp.rn';

beforeEach(async () => {
        await driver.execute('mobile: clearApp', { appId: APP_ID });
        await driver.activateApp(APP_ID);
});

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
})