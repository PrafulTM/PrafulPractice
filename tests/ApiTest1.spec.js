const { test, expect, request } = require('@playwright/test');

const loginPayload = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayload = {orders: [{country: "India", productOrderedId: "67a8dde5c0d3e6622a297cc8"}]};
const orderFetchPayload = {_id: "67ac7c82c019fb1ad6f504c3", orderById: "620c7bf148767f1f1215d2ca", orderBy: "anshika@gmail.com"}
let token; 
let orderId;

test.beforeAll(async () => {
    const apiContext = await request.newContext(); 
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
        data: loginPayload
    });

    expect(loginResponse.ok()).toBeTruthy(); 

    const loginResponseJson = await loginResponse.json(); 
    token = loginResponseJson.token; 
    // console.log(token);

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderPayload,
            headers:{ 
                'Authorization' : token,
                'Content-Type' :'application/json'

            },
        }
    );
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
   orderId =  orderResponseJson.orders[0]

   const orderFetchResponse = await apiContext.get("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/620c7bf148767f1f1215d2ca",
    {
        
        headers:{ 
            'Authorization' : token,
            'Content-Type' :'application/json'

        },
    }
   ) 
   const orderFetchResponseJson = await orderFetchResponse.json();
   console.log("Fetched Orders:", orderFetchResponseJson);
 

});

test('Verify login API token', async ({page}) => {
    console.log("Token received:", token);
    expect(token).toBeDefined(); 

    await page.addInitScript(tokenValue =>{

        window.localStorage.setItem('token', tokenValue)
    }, token)

// await page.goto("https://rahulshettyacademy.com/client/");
await page.pause();

});