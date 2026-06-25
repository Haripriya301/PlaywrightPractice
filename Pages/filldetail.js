class fillDetails
{
    constructor(page)
    {
        this.page = page
        this.frstname = page.locator("#first-name")
        this.lstname = page.locator('#last-name')
        this.pinnum = page.locator('#postal-code')
        this.cont = page.locator('#continue')
    }

    async firstName(frstname)
    {
        await this.frstname.fill(frstname)
    }

    async lastName(lstname)
    {
        await this.lstname.fill(lstname)
    }

    async pin(pinnum)
    {
        await this.pinnum.fill(pinnum)
    }

    async contin(cont)
    {
        await this.cont.click()
    }
}
export default fillDetails