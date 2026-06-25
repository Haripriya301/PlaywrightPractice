class addCart
{
    constructor(page)
    {
        this.page = page
        this.slct = page.locator("#add-to-cart-sauce-labs-backpack")
    }

    async clickCart()
    {
        await this.slct.click()
    }
}
export default addCart