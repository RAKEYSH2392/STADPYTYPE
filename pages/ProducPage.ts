import { Page } from '@playwright/test'
import { productPageLocators } from '../tests/locators/ProductPageLocators'

export class ProductPage
{
    constructor(private page : Page)
    {}

    async logout()
    {
    await this.page.click(productPageLocators.settingIcon);
    await this.page.click(productPageLocators.logoutLink);
    }

    async openAboutPage()
    {
        await this.page.click(productPageLocators.settingIcon);
        await this.page.click(productPageLocators.aboutLink)
    }
    async validateAllProductDisplayed()
    {
        const names = await this.page.locator(productPageLocators.productNames).allTextContents();
        const description = await this.page.locator(productPageLocators.productDescription).allTextContents();
        const price = await this.page.locator(productPageLocators.productPrices).allTextContents();
        const buttonCount = await this.page.locator(productPageLocators.addToCartButtons).count();

        if(names.length===0)
            throw new Error("No poduct found")

        if(names.length !== description.length || names.length !== price.length || names.length !== buttonCount)
            throw new Error("Mismatch between the product details")
    }
}