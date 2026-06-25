import {type Locator, type Page } from '@playwright/test'

export default class Login

{
   page: Page
   usernameField: Locator
   passwordField: Locator
   signInButton: Locator
   
    constructor(page : Page){
        this.page = page
        this.usernameField = page.locator("#user-name")
        this.passwordField = page.locator("#password")
        this.signInButton =  page.locator("#login-button")
    }

    async enterUsername(username:string){
        await this.usernameField.fill(username)        
    }

    async enterPassword(password:string){
        await this.passwordField.fill(password)
    }

    async clickSignInButton(){
        await this.signInButton.click()
    }
}

