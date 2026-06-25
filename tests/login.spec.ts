import { test, expect } from "@playwright/test";
import type {Page} from '@playwright/test'
import Login from "../pages-ts/loginpage"


test('Page Playwright test', async ({ page }:{page: Page}) => 
    {
        await page.goto("https://www.saucedemo.com/inventory.html")
        const lp = new Login(page)
        await lp.enterUsername("standard_user")
        await lp.enterPassword("secret_sauce")
       // await page.goto("https://www.saucedemo.com/inventory.html")
        await page.waitForTimeout(1000)
        await lp.clickSignInButton()
        //await page.locator("#user-name").fill("standard_user")
        //await page.locator("#password").fill("secret_sauce")
        //await page.waitForTimeout(1000)
        //await page.locator("#login-button").click()
        await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html')
});