const { expect } = require("@playwright/test");

class LoginTest{

    constructor(page){

         this.page = page;
         this.enterUserName = page.locator('#user-name');
         this.password = page.locator('#password');
         this.clickBtn = page.locator('#login-button');
         this.errorMsg = page.locator('[data-test="error"]');

    }
async logintest(){

    await this.page.goto('https://www.saucedemo.com/');
    expect(this.page).toHaveURL('https://www.saucedemo.com/');
    await this.enterUserName.fill('standard_user');
    await this.password.fill('secret_sauce');
    await this.clickBtn.click();
    await this.page.waitForLoadState('networkidle');
    // await this.page.locator('.inventory_item_name  a').first().waitFor();
    console.log(await this.page.locator('.inventory_item_name').allTextContents());

}

// Invalid Login
async invalidLogin(){
    await this.page.goto('https://www.saucedemo.com/');
    await this.enterUserName.fill('standard_user');
    await this.password.fill('Wrong');
    await this.clickBtn.click();
    await this.errorMsg.textContent();
    console.log(await this.errorMsg.textContent());
    // await expect(this.errorMsg.textContent()).textContent('Epic sadface: Username and password *');
    // await expect (this.errorMsg).toContainText('Epic sadface: Username and password do not match any user in this service');
    
}

}module.exports ={LoginTest}