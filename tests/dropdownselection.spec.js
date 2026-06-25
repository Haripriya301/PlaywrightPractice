import test from '@playwright/test'
test.only('dropdown',async({page})=>{
await page.goto("https://selenium.qabible.in/select-input.php")

//select by index, by value and by visibletext-> to select a dropdown
let a = await page.locator('#single-input-field')
a.selectOption({index:0})//index value starts from 0, to select any value from the dropdown, specify the index value
a.selectOption('Yellow')//this is by Value
a.selectOption({label:'Green'}) //by visible text
await page.pause()





} )
