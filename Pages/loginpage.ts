// import{Page}from"@playwright/test";
// import { BasePage } from "./Basepage";
// export class LoginPage extends BasePage{
// username;
// password;
// loginButton;


// constructor(page:Page){
// super(page)
//  this.username=this.page.locator('#user-name');
//  this.password=this.page.locator('#password');
//  this.loginButton=this.page.locator('#login-button');

// }
// async login(username:string,password:string){
// await this.username.fill(username);
// await this.password.fill(password);
// await this.loginButton.click();
// }


//}

import{Page}from"@playwright/test";




export class login{
username;
password;
logi;



constructor(private page:Page){
this.username=page.getByRole('textbox',{name:'Username'});
this.password=page.getByRole('textbox',{name:'Password'});
this.logi=page.getByRole('button',{name:'Login'});



}

async login(user:string,pass:string){
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.logi.click();
}
async goto(){

await this.page.goto('https://www.saucedemo.com');

}




}
