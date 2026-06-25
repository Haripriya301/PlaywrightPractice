import test from "@playwright/test";

test.only('locators test',async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php")
await page.locator("#message-two") //# is ID locator
await page.locator(".form-control").nth(0)  //if .operator, then its a class locator. 
//.nth is used to select the particular instance when multiple instances are available. It can be used with all operators
//nth(0) means 1st value
await page.locator('button[id="button-one"]')
//tagname[@attribute='value']the below one is written using this syntax->id="value-a"
await page.locator("//input[id='value-a']")
await page.getByLabel("Select Color")
await page.getByText("Show Message")
await page.getByPlaceholder('Message')

await page.getByRole("button",{name:"Show Message"})
//for getbylabel, role etc also, if we have more instances we can use nth.index and point that instance
//console.log(await page.title())
});



