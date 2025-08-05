const { test, expect, request } = require('@playwright/test');

const loginPayload = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
let token; // Declare token globally to use in tests

// Login before running tests
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
        data: loginPayload
    });

    expect(loginResponse.ok()).toBeTruthy(); // Ensure request succeeded

    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token; 
    console.log("Token received:", token);
});

test('Verify login and navigate to client page', async ({ page }) => {
    // Store token in local storage before page load
    await page.addInitScript(tokenValue => {
        window.localStorage.setItem('token', tokenValue);
    }, token);

    // Open the website after setting the token
    await page.goto("https://rahulshettyacademy.com/client/");

    // Pause for debugging (Remove this in production)
    await page.pause();
});
