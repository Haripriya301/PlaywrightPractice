class backto
{
    constructor(page)
    {
        this.page = page
        this.back = page.locator('#back-to-products')
    }

    async backsto()
    {
        await this.back.click()
    }
}
export default backto