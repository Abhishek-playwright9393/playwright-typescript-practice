// import{Page}from"@playwright/test";
// import { Header } from "./Header";
// export class ProductPage{
// readonly header:Header;

// constructor(private page:Page){

// this.header=new Header(this.page);

// }


// }
import{Page}from"@playwright/test";
 
export class product{

button;



constructor(private page:Page){

this.button=page.locator('#add-to-cart-sauce-labs-backpack');



}
async add(){
    await this.button.click();
}





}

