import test from '@playwright/test';

test.only('radiobtn & checkbox', async({page})=>{
await page.goto("https://selenium.qabible.in/radio-button-demo.php")
await page.locator("#inlineRadio2").click() //check() or click() can be used
await page.goto("https://selenium.qabible.in/check-box-demo.php")
console.log(await page.locator("#gridCheck").isChecked())
//we get false here because .check is not selected

await page.locator("#gridCheck").check()
//console.log(await page.locator("#gridCheck").isChecked())//by default the value of isChecked is false, only when we select any radio button it will become true
console.log(await page.locator("#gridCheck").isEnabled())
console.log(await page.locator("#gridCheck").isVisible())
//to view in debug mode, to enable debug mode
await page.pause()

}
);

//ISVISIBLE -> only checks if tat component is visible/present in the UI, no matter even if tat component is disabled
//ISENABLE -> component shud be visible and also be accessible
//ischeck->