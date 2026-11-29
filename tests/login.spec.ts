// import{test,expect}from"@playwright/test";
// import { pro } from "../Pages/amazon.ts/produc";
// import { car } from "../Pages/amazon.ts/cart";
// test('kala',async({page})=>{
// const pra=new pro(page);
// await page.goto("https://www.amazon.com");
// await pra.click("Galaxy s26 ultra");
// await pra.goo();
// await pra.ma();
// const cr=new car(page);
// await cr.but();
// await cr.cart();
// await cr.very
// });
// import{test}from"@playwright/test";
// import { login } from "../Pages/loginpage";
// import { product } from "../Pages/productpage";

// test('kala',async({page})=>{

//     const loginpage=new login(page);
//     await page.goto('https://bstackdemo.com');
//     await loginpage.logi();

// await page.context().storageState({path:'vee.json'});


// });
// // test('kalaw',async({browser})=>{
    
// const context=await browser.newContext({storageState:'abhi.json'});
// const page=await context.newPage();
// await page.goto('https://www.saucedemo.com');
// // console.log('url:',page.url());
// // console.log('title:',await page.title());
// // const pro=new product(page);
// // await pro.add();
// await page.pause();




//});


import{test}from"../fixtures";

test('vedas',async({loginn1})=>{
await loginn1.goto();
await loginn1.login('standard_user','secret_sauce');



});

