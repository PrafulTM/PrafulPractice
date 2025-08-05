const { expect } = require("@playwright/test");
const { LoginTest } = require("./loginuser.page");
const { count } = require("console");

class Product{

    constructor(page){
        this.page = page;
        this.loginPage = new LoginTest(page);
        this.logoTitle = page.locator('.app_logo');
        this.title = page.locator('.title');
        this.filter = page.locator('.product_sort_container');
        this.productNames = ['Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'];
        this.cartLink = page.locator('.shopping_cart_link')
        

    }

async pageUIChecks(){
    
    await this.loginPage.logintest();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect (this.logoTitle).toBeVisible();
    await expect (this.title).toBeVisible();
    await expect (this.filter).toBeVisible();

}

async addProduct(){

    // const productTitles = await this.page.locator('.inventory_item_name').allTextContents();
    // console.log(productTitles);
    const products = this.page.locator('.inventory_item_name'); 
        const count = await products.count();

        for (let i = 0; i < count; ++i) {
            const productText = await products.nth(i).textContent();

            if (this.productNames.includes(productText.trim())) { // Trim spaces and check if it's in the array
                await products
                    .nth(i)
                    .locator('xpath=//ancestor::div[@class="inventory_item"]//button[contains(text(),"Add to cart")]')
                    .click();
                console.log(`Added ${productText} to cart.`);
                
            }
        }}
   
    async checkOutLink(){

        
            await this.cartLink.click();
            await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');

            const productNames = await this.page.locator('.inventory_item_name').allTextContents();
            expect(productNames).toContain('Sauce Labs Onesie');
            expect(productNames).toContain('Test.allTheThings() T-Shirt (Red)');
            const productPrices = await this.page.locator('.inventory_item_price').allTextContents();
            expect(productPrices).toContain('$7.99');
            expect(productPrices).toContain('$15.99');
            const removeButtons = this.page.locator('button', { hasText: 'Remove' });
            await expect(removeButtons).toHaveCount(2);
            await expect(removeButtons.first()).toBeVisible();
            await expect(removeButtons.nth(1)).toBeVisible();
            console.log('Cart page validation successful!');

            await this.page.locator('#checkout').click();
            await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
            await this.page.locator('#first-name').fill('Praful');
            await this.page.locator('#last-name').fill('More');
            await this.page.locator('#postal-code').fill('ABC'); 
            await this.page.locator('#continue').click();

            // Validate the "Sauce Labs Onesie" item
  const onesieTitle = await this.page.textContent('text="Sauce Labs Onesie"');
  expect(onesieTitle).toBe('Sauce Labs Onesie');

  const onesieDescription = await this.page.textContent('text="Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel."');
  expect(onesieDescription).toBe('Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.');

//   const onesiePrice = await this.page.textContent('text="Sauce Labs Onesie")]/following-sibling::div[@class="inventory_item_price"]');
//   expect(onesiePrice).toBe('$7.99');


  // Validate the "Test.allTheThings() T-Shirt (Red)" item
  const tshirtTitle = await this.page.textContent('text=Test.allTheThings() T-Shirt (Red)');
  expect(tshirtTitle).toBe('Test.allTheThings() T-Shirt (Red)');

  const tshirtDescription = await this.page.textContent('text="This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton."');
  expect(tshirtDescription).toBe('This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.');

//   const tshirtPrice = await this.page.textContent('//div[contains(text(), "Test.allTheThings() T-Shirt (Red)")]/following-sibling::div[@class="inventory_item_price"]'); // Adjust the locator if needed
//   expect(tshirtPrice).toBe('$15.99');

  // Validate Payment Information
  const paymentInfo = await this.page.textContent('text="SauceCard #31337"');
  expect(paymentInfo).toBe('SauceCard #31337');

  // Validate Shipping Information
  const shippingInfo = await this.page.textContent('text="Free Pony Express Delivery!"');
  expect(shippingInfo).toBe('Free Pony Express Delivery!');

  // Validate Item Total
//   const itemTotal = await this.page.textContent('//div[contains(text(), "Item total:")]/following-sibling::div[contains(@class, "summary_subtotal_label")]'); // Adjust locator if needed
//   expect(itemTotal).toBe('$23.98');

  // Validate Tax
//   const tax = await this.page.textContent('//div[contains(text(), "Tax:")]/following-sibling::div[contains(@class, "summary_tax_label")]'); // Adjust locator if needed
//   expect(tax).toBe('$1.92');

  // Validate Total
//   const total = await this.page.textContent('//div[contains(text(), "Total:")]/following-sibling::div[@class="summary_total_label"]'); // Adjust locator if needed
//   expect(total).toBe('$25.90');

  await this.page.locator('#finish').click();
  const thankYouMessage = await this.page.textContent('text="Thank you for your order!"');
  expect(thankYouMessage).toBe('Thank you for your order!');
  const orderDispatchedMessage = await this.page.textContent('text="Your order has been dispatched, and will arrive just as fast as the pony can get there!"');
  expect(orderDispatchedMessage).toBe('Your order has been dispatched, and will arrive just as fast as the pony can get there!');

  const backHomeButtonText = await this.page.textContent('button:has-text("Back Home")');  
  expect(backHomeButtonText).toBe('Back Home');
        
        }
        
    

}



    

module.exports={Product}