import {test, expect} from '@playwright/test'
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig'
import { ProductPage } from '../pages/ProducPage'
import { LoginPage } from '../pages/LoginPage'
import { LoginLocators } from './locators/loginlocators'
import { productPageLocators } from './locators/ProductPageLocators'

test.describe("Product Page validation", ()=>
{
    let loginPage : LoginPage
    let productPage : ProductPage

    test.beforeEach(async ({page})=>
    {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })


    test("Validate Logout functionality", async ({page})=>
    {
        await productPage.logout();
        await expect(page.locator(LoginLocators.loginButton)).toBeVisible();
    })
    test("validate About page and navigate back", async ({page})=>
    {
        await productPage.openAboutPage();
        await page.waitForURL('https://saucelabs.com/**', { timeout: 20000, waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('link', { name: /book a demo/i }).first()).toBeVisible({ timeout: 20000 });
        await expect(page.getByRole('link', { name: /start free/i }).first()).toBeVisible({ timeout: 20000 });

        await page.goBack();
        await expect(page.locator(productPageLocators.settingIcon)).toBeVisible();
    })

    test("Validate Product Page", async ({page})=>
    {
        await productPage.validateAllProductDisplayed();
    })
})