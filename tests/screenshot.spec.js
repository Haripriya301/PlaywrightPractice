import test from "@playwright/test";
import { expect } from "@playwright/test";

test.only('web commands',async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php")
await page.locator("#single-input-field").fill("WELCOME")
await page.locator("#button-one").click()
await page.locator("#value-a").fill('2')
await page.locator("#value-b").fill('4')
await page.locator("#button-two").click()
//await page.screenshot({path: 'Screenshot/screenshot.png'})
//expect(await page.screenshot()) .toMatchSnapshot('obsqura.png',{ threshold: 0.2 })
}
);