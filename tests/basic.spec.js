import test from "@playwright/test";


//@smoke is tagging ised to 
test('@smoke basic playwright test',async({page})=>{
await page.goto("https://news.google.com/home?hl=en-IN&ceid=IN:en&gl=IN")
await page.waitForTimeout(1000)
console.log(await page.title())
});


//practice testing
//test.only -> only that test case will be executed

test('practice purpose',async({page})=>{
await page.goto("https://selenium.qabible.in/")

console.log(await page.title())
});




