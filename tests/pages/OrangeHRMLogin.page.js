class LoginPage{


constructor (page){
    this.page = page;
    this.enterUsername = page.locator('input[name="username"]');
    this.enterPassword = page.locator('input[name="password"]');
    this.submit = page.locator('[type="submit"]');
   
}

async navigate(){
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    
}

async login(username, password){

    await this.enterUsername.fill("Admin");
    await this.enterPassword.fill("admin123");
    await this.submit.click();
}

async getErrorMsg(){
    return await this.page.textContent(this.errorMessage);
}

}module.exports={LoginPage}