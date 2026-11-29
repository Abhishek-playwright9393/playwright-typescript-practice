import{Page}from"@playwright/test";
export class BasePage{
constructor(protected page:Page){

}
async goback(){
    await this.page.goBack();

}
async reload(){
    await this.page.reload();
}



}

await page.getByText("veda");



