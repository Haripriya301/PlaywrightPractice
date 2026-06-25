class sort
{
    constructor(page)
    {
        this.page = page
        this.loc = page.locator('[data-test="product-sort-container"]')
    }

    async selectOption(index)
    {
        await this.loc.selectOption({index:2})
    }
}
export default sort