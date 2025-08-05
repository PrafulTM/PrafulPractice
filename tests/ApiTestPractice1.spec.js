const {test, expect} = require('@playwright/test');
const { request } = require('http');

const loginPayLoad = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"}
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "67a8dde5c0d3e6622a297cc8"}]}
let token;

test('Login', async({request})=>{

//    const apiContext = await request.newContext();
   const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
       data: loginPayLoad
    });
   expect(loginResponse.ok()).toBeTruthy();
   const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
   console.log("Login Successful", token);
   
   const orderResponse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
    data:orderPayload,
    Headers:{
        'Authorization' : token,
        'Content-Type' :'application/json'
    }
});
const orderResponseJson = await orderResponse.json();
console.log(orderResponseJson);
const orderID = orderResponseJson.orders[0]


   
});

test('Place Order', async({page})=>{
    page.addInitScript(value =>{
        window.localStorage.setItem('token', value)
    },token)
    
})

