import {test, expect} from '@playwright/test'
import loginPage from '../Pages/loginpage.js'
import sort from '../Pages/sort.js'
import addCart from '../Pages/addcart.js'
import addItem from '../Pages/additem.js'
import checkout from '../Pages/checkout.js'
import fillDetails from '../Pages/filldetail.js'
import finish from '../Pages/finish.js'
import backto from '../Pages/backto.js'

test.only('E2E demo',async({page})=>
{
    await page.goto("https://www.saucedemo.com/inventory.html")
    const lp = new loginPage(page)
    //await page.waitForTimeout(1000)
    await lp.enterUsername("standard_user")
    //await page.waitForTimeout(1000)
    await lp.enterPassword("secret_sauce")
    //await page.waitForTimeout(1000)
    await lp.clickSignin()
    await page.waitForTimeout(1000)
    //await page.waitForTimeout(1000)
    //await expect (page).toHaveTitle("Swag Labs") //////////////////assertion
    //await page.locator("#user-name").fill("standard_user")
    //await page.waitForTimeout(1000)
    //await page.locator("#password").fill("secret_sauce")
    //await page.waitForTimeout(1000)
    //await page.locator("#login-button").click()
    //await page.waitForTimeout(1000)
    //await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html')
    

    const sor = new sort(page)
     //await page.waitForTimeout(1000)
    await sor.selectOption()
     await page.waitForTimeout(1000)
    //let b = await page.locator('[data-test="product-sort-container"]');//doubt  ARIA attributes and masked attributes
    //data test attributes-> masked attributes, we need to specify the exact value for data test attribute
    //b.selectOption({index:2})
    //await page.waitForTimeout(1000)

    const adk = new addCart(page)
    await adk.clickCart()
    //await page.locator("#add-to-cart-sauce-labs-backpack").click()
    await page.waitForTimeout(1000)

    const adi = new addItem(page)
    await adi.callShop()
    //await page.locator('[data-test="shopping-cart-link"]').click() //doubt
    await page.waitForTimeout(1000)
    
    const check = new checkout(page)
    await check.chkout()

    //await page.locator('#checkout').click()
    await page.waitForTimeout(3000)

    const fd = new fillDetails(page)
    await fd.firstName("Hari")
    //await page.waitForTimeout(1000)
    await fd.lastName("priya")
    //await page.waitForTimeout(1000)
    await fd.pin('678989')
    //await page.waitForTimeout(1000)
    await fd.contin()
    await page.waitForTimeout(1000)
    //await page.locator("#first-name").fill("hari")
    //await page.waitForTimeout(1000)
    //await page.locator('#last-name').fill("priya")
    //await page.waitForTimeout(1000)
    //await page.locator('#postal-code').fill("682301")
     //await page.waitForTimeout(3000)
    //await page.locator('#continue').click()
     //await page.waitForTimeout(3000)


    const fan = new finish(page)
    //await page.waitForTimeout(2000)
    await fan.finishes()
    await page.waitForTimeout(2000)
    //await page.locator('#finish').click()
    // await page.waitForTimeout(3000)
    
     const bck = new backto(page)
     await page.waitForTimeout(2000)
     await bck.backsto()
     //await page.waitForTimeout(2000)

     //await page.locator('#back-to-products').click()
    //await page.waitForTimeout(3000)



    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html')
 //await expect(page).toBe
    await page.pause()
})

//wait for loadstate 
//timeout-> to get delay