import test from "@playwright/test";

test('practice purpose',async({page})=>{
await page.goto("https://selenium.qabible.in/")

console.log(await page.title())
});
