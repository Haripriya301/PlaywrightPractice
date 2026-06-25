class addItem
{
    constructor(page)
    {
        this.page = page
        this.shop = page.locator('[data-test="shopping-cart-link"]')
    }

    async callShop()
    {
        await this.shop.click()
    }
}
export default addItem