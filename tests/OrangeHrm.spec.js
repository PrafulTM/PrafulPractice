
const {test, expect} = require('@playwright/test');
const {LoginPage} = require('../tests/pages/OrangeHRMLogin.page');
const exp = require('constants');
let loginPage;

test('Valid Login',async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
     loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login();
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.close();
    // await page.pause();

})

test('Invalid Login', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await loginPage.navigate();
    await loginPage.login('Admin', 'Invalid');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe('Invalid credentials');


    
    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // await loginPage.login();
    // await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

})