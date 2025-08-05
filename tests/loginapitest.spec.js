const {test, expect,request} =  require('@playwright/test')
const loginPayLoad = {
userMail:"standard_user",
UserPassword:'secret_sauce'
}

test.only('Login api', async()=>{
  const apiContext =  await request.newContext()
  const loginResponse = await apiContext.post('https://www.saucedemo.com/',
    {
        data:loginPayLoad
    }) // will give u a response 
    expect(loginResponse.ok())
})