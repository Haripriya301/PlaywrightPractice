class finish
{
    constructor(page)
    {
        this.page= page
        this.fin = page.locator('#finish')
    }

    async finishes()
    {
        await this.fin.click()
    }
    
}
export default finish