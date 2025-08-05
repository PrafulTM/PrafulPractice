const {test, expect} = require('@playwright/test')
const {LoginTest} = require('./pages/loginuser.page')
const {Product} = require('../tests/pages/product.page')


test('Login Test', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const loginUser = new LoginTest(page);
    await loginUser.logintest();
    await loginUser.invalidLogin();
    await expect(page).toHaveTitle('Swag Labs');
    const productPage = new Product(page);
    await productPage.pageUIChecks();
    await productPage.addProduct();
    await productPage.checkOutLink();
    await page.pause();
    



}


// test('Product Page Checks', async({page})=>
// {
// await

// }




)