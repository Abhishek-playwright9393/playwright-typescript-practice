// // import{test as base}from"@playwright/test";
// // import { Loginpage1 } from "./Pages/loginpage1";


// // export const test=base.extend<{

// //     login:Loginpage1;
// // }>({

// // login:async({page},use)=>{
// // const product=new Loginpage1(page);
// // await use(product);



// // }



// // })


// import{test as base}from"@playwright/test";
// import { Loginpage1 } from "./Pages/loginpage1";
// import { productpag } from "./Pages/productpage1";
// import { Header } from "./Pages/Header";

// export const test=base.extend<{
//     login:Loginpage1;
// go:productpag;
// ho:Header;
// }>({
//     login:async({page},use)=>{

//     await use(new Loginpage1(page));
//     },
// go:async({page},use)=>{
//     await use(new productpag(page));


// },
// ho:async({page},use)=>{
// await use(new Header(page));

// }



// })
import{test as base}from"@playwright/test";
import { login } from "./Pages/loginpage";
type fix={
    loginn1:login;
    loginn2:login;
}
export const test=base.extend<fix>({

loginn1:async({browser},use)=>{
const context=await browser.newContext();
const page=await context.newPage();


await use(new login(page));
await context.close();
},
loginn2:async({browser},use)=>{

const context=await browser.newContext();
const page=await context.newPage();



    await use(new login(page));
await context.close();
}



})