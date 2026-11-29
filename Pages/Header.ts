import{Page}from"@playwright/test";
export class Header{
readonly searchBox;
constructor(private page:Page){

this.searchBox=this.page.getByPlaceholder('Search Amazon.in');

}
async search(text:string){
    await this.searchBox.fill(text);
}


}
await page.getByRole("abhishek"):

await page.getByRole("cricket"):

<<<<<<< HEAD


await page.getByRole("bangalore"):
=======
await page.locator('kala');
>>>>>>> origin/main
