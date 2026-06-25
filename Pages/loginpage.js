class loginPage
{
    constructor(page)
    {
        this.page = page
        this.usrName = page.locator("#user-name")
        this.pw = page.locator("#password")
        this.signinbutton = page.locator("#login-button")
    }

    async enterUsername(usrName)
    {
        await this.usrName.fill(usrName)
    }

    async enterPassword(pw)
    {
        await this.pw.fill(pw)
    }

    async clickSignin()
    {
        await this.signinbutton.click()
    }

}
export default loginPage
