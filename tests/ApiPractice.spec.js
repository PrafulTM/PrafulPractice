const { test, expect } = require('@playwright/test');

const loginPayload = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] };
let token;
let orderId;

test('Login API', async ({ request }) => {
    const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
        data: loginPayload
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;

    console.log("Login Successful", token);

    const orderResponse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
        data: orderPayload,
        headers: {
            "Authorization": token, // ✅ Fixed header name
            "Content-Type": "application/json" // ✅ Fixed header name
        },
    });

    const orderResponseJson = await orderResponse.json(); // ✅ Added `await`
    orderId = orderResponseJson.orders[0];

    expect(orderResponse.ok()).toBeTruthy();
    console.log("Order ID:", orderId);
});

test('API Token', async ({ page }) => {
    await page.addInitScript(tokenValue => {
        window.localStorage.setItem('token', tokenValue);
    }, token); // ✅ Ensure token is passed correctly
});
