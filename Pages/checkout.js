class checkout
{
    constructor(page)
    {
        this.page = page
        this.checkout = page.locator('#checkout')
    }

    async chkout()
    {
        await this.checkout.click()
    }
}
export default checkout