import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
test('google',async({page})=>{
await page.goto('https://www.Google.com');
await page.getByRole('combobox').fill('youtube').click('Enter');
//await.keyboard.press.('Enter');
});

test('3',async({page})=>{
await page.goto('https:www.wikipedia.com');
await expect(page).toHaveTitle(/wikipedia/i);
await expect (page).toHaveTitle(/india/i);

});

test('4',async({page})=>{
 await page .goto('https:www.wikipedia.com');
await page.getByRole('searchbox').fill('playwright');
await page.keyboard.press('Enter');
await page.waitForURL('**/wiki/**');
//await expect(page)ForLoadState();.toHaveTitle(/Wikipedia.*playwright/i);
console.log('title=',await page.title());


});

test('5',async({page})=>{
await page.goto('https:www.bikewale.com')
//await page.getByRole('textbox',{name:'search'}).fill('tvs iqube');
await page.getByPlaceholder('search your bike').fill('tvs iqube');
await page .keyboard.press('Enter');
await page.waitForURL(/bikewale/);
console.log('title=',await page.title());
await expect(page).toHaveTitle(/new bikes.*bikewale/i);

});

test('6',async({page})=>{
  //await page.goto('https://en.wikipedia.org/wiki/Playwright');
await page.goto('https://www.wikipedia.org');
await page.getByRole('searchbox').fill('playwright');
await page.keyboard.press('Enter');
//await expect(page).toHaveTitle(/playwright/i);
//await page.waitForURL(/playwright/i);//if we use wikipedia instead of playwright 
// it was not showing title in terminal
//await page.waitForTimeout(3000);//avoid this it not recommended in company
//console.log('URL=',await page.url());
//console.log('title=',await page.title());//to see title in terminal
await expect(page).toHaveTitle(/playwright - wikipedia/i);

});

test('7',async({page})=>{
await page.goto('https://www.bikewale.com');
await page.getByPlaceholder('Search').first().fill('tvs iqube');
//await page.pause();
await page.getByText('TVS iQubeCheck On-Road Price').click();
//await page.getByRole('button',{name:'search'}).click();
//console.log('url=',page.url());
//await page.waitForTimeout(5000);
//console.log('url after 5sec=',page.url());
//await page.getByPlaceholder('search ').first().press('Enter');
//await page.keyboard.press('Enter');
//await page.pause();
//await page.waitForURL(/iqube/i);
//await page.waitForTimeout(3000);

//console.log(page.url());
await expect(page).toHaveTitle(/iqube/i);
console.log('title=',await page.title());

});


test('9',async({page})=>{
await page.goto('https://www.bikewale.com');
console.log(await page.getByRole('button',{name:'search'}).count());

});

test('10',async({page})=>{
await page.goto('https://www.amazon.in');
await page.getByRole('searchbox',{name:'search amazon.in'}).fill('laptop');
await page.getByText('laptop for gaming').click(); //mainly for search where it shows suggestion list
//await page.getByRole('searchbox',{name:'search amazon.in'}).press('Enter');
await expect(page).toHaveTitle(/laptop for gaming/i);
console.log('title=',await page.title());

});

test('11',async({page})=>{
await page.goto('https://www.amazon.in');
await page .getByRole('link',{name:'Mobiles'}).click();
await page.getByRole('link',{name:'nord 6'}).click();
//image use as 'img' and all image in ecommerce are link
//await page.getByRole('button',{name:'buy now'}).click();
//console.log('title=',await page.title());
await expect(page).toHaveTitle(/nord 6/i);


});
test('12',async({page})=>{
await page.goto('https://www.meesho.com');
await page.getByRole('textbox',{name:/try saree/i}).fill('men shirt');
await page.getByRole('textbox',{name:/try saree/i}).press('Enter');
await page.getByRole('link',{name:'fancy modern men shirt'}).click();
console.log('title=',await page.title());
//acess denied

});

test('13',async({page})=>{
await page.goto('https://www.flipkart.com');
await page.keyboard.press('Escape');
await page.getByRole('textbox',{name:'search for products'}).fill('toys');
await page.getByRole('link',{name:'toys for boys'}).click();
//await page.getByText('toys for boys').click();
//await page.pause();
//await page.getByRole('textbox',{name:'search for products'}).press('Enter');
//console.log('title=',await page.title());
await expect(page).toHaveTitle(/toys.*best price/i);
//await page.getByRole('button',{name:' X '}).click(); need to learn

});

test('14',async({page})=>{//link
await page.goto('https://playwright.dev');
await page.getByRole('link',{name:'get started'}).click();
await page.getByRole('link',{name:/writing test/i}).first().click();
await expect(page).toHaveTitle(/writing test/i);
//console.log('url=',await page.url());
//await expect(page).toHaveURL(/playwright.*writing-test/i);
await expect(page).toHaveURL('https://playwright.dev/docs/writing-tests');
await page.getByRole('link',{name:'Generating test'}).first().click();
await expect(page).toHaveTitle(/generating test/i);
await expect(page).toHaveURL('https://playwright.dev/docs/codegen-intro');

});


test('15',async({page})=>{
await page.goto('https://playwright.dev');
await page.getByRole('link',{name:'Get started'}).click();
//await expect(page.getByRole('link',{name:/vs code/i}).first()).toBeVisible();
//await expect(page.getByRole('link',{name:/Trace viewer/i}).first()).toBeVisible();
await expect(page.getByRole('link',{name:'Docs'})).toBeVisible();
await expect(page.getByRole('link',{name:'Discord server'})).toBeVisible();

});


test('16',async({page})=>{//button
await page.goto('https://www.saucedemo.com');
await expect(page.getByRole('button',{name:/login/i})).toBeVisible();
});

test('17',async({page})=>{
await page.goto('https://demoqa.com/buttons');
await expect(page.getByRole('button',{name:/double click me/i})).toBeVisible();
await expect(page.getByRole('button',{name:/right click me/i})).toBeVisible();
await expect(page.getByRole('button',{name:'Click Me',exact:true})).toBeVisible();//exact:true is used to match excatly
//if same one or more element are there avoid //i regex and use'' for exact match
});

test('18',async({page})=>{
await page.goto('https://www.w3schools.com/howto/howto_css_login_form.asp');
await expect(page.getByRole('button',{name:'Login'})).toBeVisible();

});

test('19',async({page})=>{//text verify
await page.goto('https://example.com');
await page.getByRole('link',{name:/learn more/i}).click();
await expect(page.getByText('Example Domains',{exact:true}).first()).toBeVisible();
//await expect(page.getByText('Example Domain')).toBeVisible();
//check how we used exact:true in getbyrole and getbytext

});
test('20',async({page})=>{
await page.goto('https://www.saucedemo.com');
//await expect(page.getByRole('heading',{name:/swag labs/i})).toBeVisible();//not worked 
await expect(page.getByText('Swag Labs')).toBeVisible();

});
test('21',async({page})=>{
await page.goto('https://playwright.dev');
await expect(page.getByText('Playwright').first()).toBeVisible();
await expect(page.getByRole('heading',{name:'Playwright Test'})).toBeVisible();

});

test('22',async({page})=>{//input field test
await page.goto('https://www.saucedemo.com');
await expect(page.getByRole('textbox',{name:/username/i})).toBeVisible();

});

test('23',async({page})=>{
await page.goto('https://www.saucedemo.com');
await expect(page.getByRole('textbox',{name:/Password/i})).toBeVisible();

});

test('24',async({page})=>{
await page.goto('https://www.google.com');
await expect(page.getByRole('combobox',{name:'Search'})).toBeVisible();

});

test('25',async({page})=>{//image logo
await page.goto('https://playwright.dev');
await expect(page.getByRole('img',{name:/playwright logo/i})).toBeVisible();

});

test('26',async({page})=>{
await page.goto('https://www.wikipedia.org');
//await page.pause();
await expect(page.getByRole('navigation',{name:'Top languages'})).toBeVisible();
});

test('27',async({page})=>{
await page.goto('https://www.python.org');
await expect(page.getByRole('img',{name:/python/i})).toBeVisible();

});

//tobehidden
test('28',async({page})=>{
await page.goto('https://demoqa.com/modal-dialogs');
await page.getByRole('button',{name:'Small modal'}).click();
//await page.getByRole('button',{name:'Close',exact:true}).click();
// does not work because there were 2 close button like x so we used text
//await expect(page.getByRole('button',{name:'Close',exact:true})).toBeHidden();
await page.getByText('Close').click();
//await page.getByLabel('Close').click();
await expect(page.getByText('Close')).toBeHidden();

});
test('29',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/entry_ad');
//await page.getByRole('button',{name:'Close'}).click();
//await page.pause();
await page.getByText('Close',{exact:true}).click();
await expect(page.getByText('Close',{exact:true})).toBeHidden();

});

test('30',async({page})=>{
await page.goto('https://getbootstrap.com/docs/5.3/components/modal/');
//await page.pause();
//console.log(await page.getByRole('button',{name:/launch demo modal/i}).count());
await page.getByRole('button',{name:/launch demo modal/i }).nth(1).click();
// nth for rank of number or series of number if more presents
//await page.getByText('Close',{exact:true}).click();
//await page.getByLabel('Close',{exact:true}).click();
await page.locator('#exampleModalLong').getByText('Close', { exact: true }).click();//used by inspect from debug no other name because of somany same 
await expect(page.locator('#exampleModalLong').getByText('Close',{exact:true})).toBeHidden();

});
//text practice
test('31',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
await page.getByRole('button',{name:'Start'}).click();
await expect (page.getByText('Loading')).toBeVisible();
await expect(page.getByText('Loading')).toBeHidden({timeout:10000});
//use timeout because hidden take 8s but playwright wait 5s so used 10s

//await expect(page.locator('#loading')).toBeHidden();

});
test('32',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/entry_ad');
await page.getByText('Close',{exact:true}).click();
await expect(page.getByText('THIS IS A MODAL WINDOW',{exact:true})).toBeHidden();
//DONOT USE CLOSE BECAUSE WE ARE NOT CHECKING CLOSE BUTTON HIDDEN WE WANT THAT POP PAGE NAME TO BE HIDDEN
//there are text and button verify
});

test('33',async({page})=>{
await page.goto('https://demoqa.com/modal-dialogs');
await page.getByRole('button',{name:'Small modal'}).click();
await page.getByText('Close',{exact:true}).click();
await expect(page.getByText('Small Modal',{exact:true})).toBeHidden();

});
//tohavetext
test('34',async({page})=>{
await page.goto('https://example.com');
await expect(page.getByRole('heading',{name:'Example Domain'})).toHaveText('Example Domain');

});
test('35',async({page})=>{
await page.goto('https://playwright.dev');
await expect(page.getByRole('heading',{name:'Playwright Test'})).toHaveText('Playwright Test');//1
await expect(page.getByRole('heading').nth(1)).toHaveText('Playwright Test');//2
//both are ok so if there is not locator for element we use 1st or if we have element with locator we use 2nd

});
test('36',async({page})=>{
await page.goto('https://playwright.dev/');
await expect(page.getByRole('link',{name:'Get started'})).toHaveText('Get started');

});

test('37',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await expect(page.getByText('Swag Labs')).toHaveText('Swag Labs');

});
test('38',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await expect(page.getByRole('button',{name:'Login'})).toHaveText('Login');

});
test('39',async({page})=>{
await page.goto('https://demoqa.com/buttons');
await expect(page.getByRole('button',{name:'Double Click Me'})).toHaveText('Double Click Me');

});

test('40',async({page})=>{
await page.goto('https://example.com');
await expect(page.getByRole('link',{name:'learn more'})).toHaveText('Learn more');

});
test('41',async({page})=>{
await page.goto('https://www.amazon.in')
await expect(page.getByRole('link',{name:'Mobiles'})).toHaveText('Mobiles');

});
//tocontaintext
test('42',async({page})=>{
await page .goto('https://example.com');
await expect(page.getByRole('heading')).toContainText('Domain');

});

test('43',async({page})=>{
await page.goto('https://example.com');
await expect(page.getByRole('heading')).toContainText('Example');

});

test('44',async({page})=>{
await page.goto('https://playwright.dev')
//await expect(page.getByRole('heading',{name:'CLI'}).first()).toContainText('Playwright');
await expect(page.getByRole('heading',{name:'CLI'}).first()).toHaveText('Playwright CLI');
});

test('45',async({page})=>{
await page.goto('https://demoqa.com/buttons');
await expect(page.getByRole('button',{name:'Click Me',exact:true})).toContainText('Me');
});
test('46',async({page})=>{
await page.goto('https://example.com')
//await expect(page.getByRole('link',{name:'Learn more'})).toContainText('more');
await expect(page.getByRole('link')).toContainText('learn');

});

//toHaveValue
test('47',async({page})=>{
await page.goto('https://www.google.com')
await page.getByRole('combobox').fill('playwright');
await page.getByRole('combobox').press('Enter');
await expect(page.getByRole('combobox')).toHaveValue('playwright');

});

test('48',async({page})=>{
await page.goto('https://www.amazon.in');
await page.getByRole('searchbox').fill('oneplus mobile');
await page.getByRole('searchbox').press('Enter'); 
//it help to verify the text after the enter also but i think it helps like shopping etc but like login username and password
//  we can verify the text is fill but after enter it just go to next page rigth 
await expect(page.getByRole('searchbox')).toHaveValue('oneplus mobile');

});

test('49',async({page})=>{
await page.goto('https://www.saucedemo.com/')
await page.getByRole('textbox',{name:'Username'}).fill('abhishek');
await expect(page.getByRole('textbox',{name:'Username'})).toHaveValue('abhishek');

});

test('50',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.getByRole('textbox',{name:'Password'}).fill('Password*123*123');
await expect(page.getByRole('textbox',{name:'Password'})).toHaveValue('Password*123*123');
//human see -.... but browers stores- the text and finally palywright checks

});

test('51',async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form');
//await page.locator('#Current Address').fill('bangalore');
await page.getByRole('textbox',{name:/current address/i}).fill('bangalore');
await expect(page.getByRole('textbox',{name:/current address/i})).toHaveValue('bangalore');

});

test('53',async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form');
await page.getByRole('textbox',{name:/current address/i}).fill('bangalore');
await expect(page.getByRole('textbox',{name:/current address/i})).toHaveValue('bangalore');

});

//tobeenabled(clickable)
test('54',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
await expect(page.getByRole('button',{name:'Enable'})).toBeEnabled();

});
test('55',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await expect(page.getByRole('button',{name:'Login'})).toBeEnabled();

});
test('56',async({page})=>{
await page.goto('https://example.com/');
await expect(page.getByRole('link',{name:'Learn more'})).toBeEnabled();
});

//tobedisabled(not clickable)
test('57',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
await expect(page.getByRole('textbox')).toBeDisabled();
});
test('58',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
await page.getByRole('button',{name:'Enable'}).click();
await expect(page.getByRole('textbox')).toBeEnabled();

});

test('59',async({page})=>{
await page.goto("https://www.google.com");
await expect(page.getByRole('combobox')).toBeEnabled();

});

test('60',async({page})=>{
await page.goto('https://bikewale.com');
await page.getByText('Log In').click();
await expect(page.getByRole('button',{name:'GET OTP'})).toBeEnabled();

});

//tobechecked()tick(if the checkbox is already checked and if we want to tick playwright will not tick again )
test('61',async({page})=>{
await page.goto('https://DemoQA.com/checkbox');
await page.locator('.rc-tree-switcher').click();
//await page.getByRole('treeitem',{name:'Select Home Home'}).click(); not worked
await page.getByRole('checkbox',{name:'select Home'}).check();
await expect(page.getByRole('checkbox',{name:'select Home'})).toBeChecked();

});
test('62',async({page})=>{
await page.goto('https://demoqa.com/checkbox');
await page.locator('.rc-tree-switcher').click();
await page.getByRole('checkbox',{name:'Select Desktop'}).check();
//await expect(page.getByRole('checkbox',{name:'Select Home'})).toBeChecked();
await expect(page.getByRole('checkbox',{name:'Select Desktop'})).toBeChecked();

});
test('63',async({page})=>{
await page.goto('https://demoqa.com/radio-button');//in url if sapace inbetween word use(-)
await page.getByRole('radio',{name:'yes'}).check();
await expect(page.getByRole('radio',{name:'yes'})).toBeChecked();
});
test('64',async({page})=>{
await page.goto('https://demoqa.com/radio-button');
await page.getByRole('radio',{name:'Impressive'}).check();
await expect(page.getByRole('radio',{name:'Impressive'})).toBeChecked();
});
test('65',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes')
await page.getByRole('checkbox').first().check();
//await page.getByText('checkbox 1').check();
//await page.getByRole('checkbox',{name:'checkbox 1'}).check();
await expect (page.getByRole('checkbox').first()).toBeChecked();
await page.getByRole('checkbox').nth(1).check();
await expect(page.getByRole('checkbox').nth(1)).toBeChecked();

});
//.not.tobechecked(assertion and uncheck(action)
test('66',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
await page.getByRole('checkbox').nth(1).uncheck();
//await page.getByRole('checkbox').nth(1).uncheck();
});

test('67',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
await page.getByRole('checkbox').nth(1).uncheck();
await expect (page.getByRole('checkbox').nth(1)).not.toBeChecked();
//await expect(page.getByRole('checkbox').nth(1)).toBeChecked();

});

test('68',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
await page.getByRole('checkbox').first().check();
await expect(page.getByRole('checkbox').first()).toBeChecked();
await page.getByRole('checkbox').first().uncheck();
await expect(page.getByRole('checkbox').first()).not.toBeChecked();

});

test('69',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
const checkbox=page.getByRole('checkbox').first();
//const used for when we are using same element locator many time we cn create 1 common 
// by const so that not need to wright many time
await checkbox.check();
await expect (checkbox).toBeChecked();
await checkbox.uncheck();
await expect(checkbox).not.toBeChecked();

});

//tohaveattribute
test('70',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
const password=page.getByRole('textbox',{name:'password'});
await expect(password).toHaveAttribute('type','password');

});

test('71',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
const username=page.getByRole('textbox',{name:'username'});
await expect(username).toHaveAttribute('type','text');

});

test('72',async({page})=>{
await page.goto('https://the-internet.herokuapp.com');
const link=page.getByRole('link',{name:'Form Authentication'});
await expect(link).toHaveAttribute('href','/login');

});

test('73',async({page})=>{
await page.goto('https://the-internet.herokuapp.com');
const link=page.getByRole('link',{name:'Forgot Password'});
await expect(link).toHaveAttribute('href','/forgot_password');

});
test('74',async({page})=>{
await page.goto('https://demoqa.com/text-box');
const name=page.getByRole('textbox',{name:'Full Name'});
await expect(name).toHaveAttribute('placeholder','Full Name');
});

test('75',async({page})=>{
await page.goto('https://demoqa.com/text-box');
  const name=page.getByRole('textbox',{name:'name@example.com'});
  await expect(name).toHaveAttribute('placeholder','name@example.com');
});

//tohavecount
test('76',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
const checkboxes=page.locator('input[type="checkbox"]');
await expect(checkboxes).toHaveCount(2);
});

test('77',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
const check=page.getByRole('checkbox');
await expect(check).toHaveCount(2);

});
test('78',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/add_remove_elements/')
const click=page.getByRole('button',{name:'Add Element'});
await(click).click();
await(click).click();
await(click).click();
const add=page.getByRole('button',{name:'Delete'});
await expect(add).toHaveCount(3);

});
test('79',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom');
await expect(page.locator('table tbody tr')).toHaveCount(10);
//table tbody tr
});
test('80',async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
await expect(page.getByRole('checkbox')).toHaveCount(2);
await page.getByRole('checkbox').first().check();
await expect(page.getByRole('checkbox').first()).toBeChecked();
await expect(page.getByRole('checkbox')).toBeChecked();

});

//tohave css
test('81',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login')
await expect(page.getByRole('button',{name:'Login'})).toHaveCSS('background-color','rgb(43, 166, 203)');
});
test('82',async({page})=>{
await page.goto('https://demoqa.com/buttons');
await expect(page.getByRole('button',{name:'Double click me'})).toHaveCSS('background-color','rgb(13, 110, 253)');

});
test('83',async({page})=>{
await page.goto('https://demoqa.com/buttons');
await expect(page.getByRole('button',{name:'Double click me'})).toHaveCSS('font-size','16px');

});
test('84',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/large');
await expect(page.getByRole('cell',{name:'1.1',exact:true})).toHaveCSS('color','rgb(34, 34, 34)');

});
//tohaveclass

test('85',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom')
//await expect(page.getByRole('link',{name:'foo'}).first()).toHaveClass('button');
await expect(page.locator('.button').first()).toHaveClass('button');
});

test('86',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login')
await page.locator('.radius').click();
await expect(page.getByText('Your Username is invalid')).toBeVisible();
await expect(page.locator('.radius')).toHaveClass('radius');//. is for class and #  for id
//tohaveclass only deal or work with class attribute not to (id) (type) etc
});

test('87',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
const login=page.locator('.radius');
await expect(login).toHaveClass('radius');

});

test('88',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom')
const login=page.locator('.button').first();
await expect(login).toHaveClass('button');

});

test('89',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom')
const red=page.locator('.button.alert');
await expect(red).toHaveClass('button alert');//in asertion no need to give(.)in between 
//only give(.)instead of space in between in locator css

});

test('90',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom')
const green=page.locator('.button.success');
await expect(green).toHaveClass('button success');
});
test('91',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login')
await page.getByRole('button',{name:'Login'}).click();
await expect(page.getByText('your username is invalid')).toBeVisible();
await expect(page.getByRole('button',{name:'Login'})).toHaveClass('radius');

});

//tocontainclass
//partial match the class words
test('92',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom');
const alert=page.locator('.button.alert');
await expect(alert).toContainClass('alert');

});

test('93',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/challenging_dom');
const success=page.locator('.button.success');
await expect(success).toContainClass('success');
});
test('94',async({page})=>{
  const button=page.locator('.btn.btn-success.active.rounded');
await expect(button).toContainClass('active');
await expect(button).toContainClass('rounded');
await expect(button).toContainClass('btn-success');

});

//tohaveattribute in locator 
test('95',async({page})=>{
await page.goto('https://www.wikipedia.org');
//await page.locator("input[name='search']").click();
//await page.locator('[name="search"]').fill('abhi');//always use ' or " in attributes 
//await page.locator('[type="search"]').fill('abhi');
await page.locator('input[type="search"]').fill('abhi');
});

test('96',async({page})=>{
await page.goto('https://playwright.dev');
//await page.locator('[href="/docs/intro"]').click();
await page.locator('a[href="/docs/intro"]').first().click();
});
test('97',async({page})=>{
await page.goto('https://www.amazon.in');
//await page.locator('[type="text"]').click();//(1)
//await expect(page.locator('[type="text"]')).toHaveAttribute('type','text');
//await page.locator('input[name="field-keywords"]').click();//(2)
//await expect(page.locator('input[name="field-keywords"]')).toHaveAttribute('name','field-keywords');
//await page.locator('[value=""]').click();//(3)
//await expect(page.locator('[value=""]')).toHaveAttribute('value',''); //here it was not avable of value name so used empty
//await page.locator('[placeholder="Search Amazon.in"]').click();//(4)
//await expect(page.locator('[placeholder="Search Amazon.in"]')).toHaveAttribute('placeholder','Search Amazon.in');
await page.locator('[aria-label="Search Amazon.in"]').click();//(5)
await expect(page.locator('[aria-label="Search Amazon.in"]')).toHaveAttribute('aria-label','Search Amazon.in');

});

//tohaveid
test('98',async({page})=>{
await page.goto('https://www.saucedemo.com');
//await page.getByRole('textbox',{name:'username'}).click();
//await expect(page.getByRole('textbox',{name:'username'})).toHaveId('user-name');
await page.locator('#user-name').click();
await expect(page.locator('#user-name')).toHaveId('user-name');

});
test('99',async({page})=>{
await page.goto('https://www.saucedemo.com');
//await page.getByRole('textbox',{name:'password'}).click();
await page.locator('#password').click()
await expect(page.locator('#password')).toHaveId('password');

});
test('100',async({page})=>{
await page.goto('https://saucedemo.com');
//await page.getByRole('button',{name:'Login'}).click()
//await expect(page.getByRole('button',{name:'Login'})).toHaveId('login-button');
//await page.locator('[data-test="login-button"]').click();
//await expect(page.locator('[data-test="login-button"]')).toHaveAttribute('data-test','login-button');
await page.locator('#login-button').click();
await expect(page.locator('#login-button')).toHaveId('login-button');
});
test('101',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login')
await page.locator('#username').click();
await expect(page.locator('#username')).toHaveId('username');

});
test('102',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login')
//await page.locator('[name="password"]').click();
//await expect(page.locator('[name="password"]')).toHaveAttribute('name','password');
await page.locator('#password').click();
await expect(page.locator('#password')).toHaveId('password');

});
test('103',async({page})=>{
await page.goto('https://demoqa.com/text-box');
//await page.locator('#userName').click();
//await expect(page.locator('#userName')).toHaveId('userName');
//await page.locator('#userEmail').click();
//await expect(page.locator('#userEmail')).toHaveId('userEmail');
await page.locator('#currentAddress').click();
await expect(page.locator('#currentAddress')).toHaveId('currentAddress');
});

//tohavecount();
test('104',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
//const count=await page.getByRole('checkbox').count();
//console.log(count);
console.log(await page.locator('[type="checkbox"]').count());
await expect (page.locator('[type="checkbox"]')).toHaveCount(2);
});

test('105',async({page})=>{
await page.goto('https://www.bikewale.com');
console.log(await page.getByRole('textbox').count());
await expect (page.getByPlaceholder('Search')).toHaveCount(4);
});

test('106',async({page})=>{
await page.goto('https://demoqa.com/text-box')
const login=page.getByRole('textbox',{name:'Full Name'});
await (login).fill('Abhishek');
await expect(login).toHaveJSProperty('value','Abhishek');

});
test('107',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
const check=page.locator('input[type="checkbox"]').nth(1);//last() also work
await expect(check).toHaveJSProperty('checked',true);//true should not be in string

});
test('108',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
await page.getByRole('checkbox').nth(0);
await expect(page.getByRole('checkbox').nth(0)).toHaveJSProperty('checked',false);//false is used to verify as unchecked
//await expect(page.getByRole('checkbox').first()).not.toBeChecked();

});
test('109',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
const textbox=page.locator('input[type="text"]');
await expect(textbox).toHaveJSProperty('disabled',true);
await page.getByRole('button',{name:'Enable'}).click();
await expect(textbox).toHaveJSProperty('disabled',false);

});
//toBeEditable();
//.not.toBeEditable();
test('110',async({page})=>{
  await page.goto('https://www.amazon.in');
  const box=page.getByRole('searchbox');
  await expect(box).toBeEditable();
await expect(box).toBeEnabled();

});
test('111',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/');
await page.getByRole('textbox',{name:'Username'}).fill('Admin');
await page.getByRole('textbox',{name:'Password'}).fill('admin123');
await page.getByRole('button',{name:'Login'}).click();
await page.getByRole('link',{name:'Maintenance'}).click();
//await expect(page.locator('input[name="username"]')).toBeEditable();
await expect(page.locator('input[name="username"]')).not.toBeEditable();
});
//toBeEmpty();
test('112',async({page})=>{
await page.goto('https://www.amazon.in');
await expect(page.getByRole('searchbox')).toBeEmpty();

});
test('113',async({page})=>{
await page.goto('https://demoqa.com/text-box');
await page.getByRole('textbox',{name:'Full Name'}).fill('abhi');
await expect(page.getByRole('textbox',{name:'Full Name'})).not.toBeEmpty();
});

//toHaveValues(); its used for only multiple dropdows not for textbox
//toHaveValues(); its used for textboxex and nly one dropdown
test('114',async({page})=>{
await page.goto('https://demoqa.com/text-box');
const text=page.getByRole('textbox',{name:'Full Name'});
await(text).fill('abhi');
await expect(text).toHaveValue('abhi');

});
test('115',async({page})=>{
await page.goto('https://www.lambdatest.com/selenium-playground/select-dropdown-demo');
const state=page.locator('#multi-select');
await(state).click();//very very important topic use click(); before the selectoption
await (state).selectOption({value:'California'});
//await expect(state).toHaveValues(['California','Ohio']);

await page.getByRole('button',{name:'First Selected'}).click();
await (state).selectOption('Ohio');
await page.getByRole('button',{name:'Get Last Selected'}).click();
await(state).selectOption(['California','Ohio']);//while using selectoption in tobhavevalues must use [] at first and inside we can use''


});
test('116',async({page})=>{
await page.goto('https://www.lambdatest.com/selenium-playground/select-dropdown-demo');
const state=page.locator('#multi-select');
await(state).click();
await page.getByRole('option',{name:'California'}).click();
await page.getByRole('button',{name:'First Selected'}).click();

});
//tobefocused();
test('117',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
await page.getByRole('textbox',{name:'Username'}).click();
await expect(page.getByRole('textbox',{name:'Username'})).toBeFocused();
});
test('118',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
const pass=page.getByRole('textbox',{name:'Password'});
await (pass).click();
await expect(pass).toBeFocused();
await expect(page.getByRole('textbox',{name:'Username'})).not.toBeFocused();

});
test('119',async({page})=>{
await page.goto('https://demoqa.com/text-box');
await page.getByRole('button',{name:'Submit'}).focus();
await expect(page.getByRole('button',{name:'Submit'})).toBeFocused();

});
test('120',async({page})=>{
await page.goto('https://demoqa.com/text-box');
const user=page.getByRole('textbox',{name:'Full Name'});
await(user).focus();//focus is used to be automatically focused on element so that user can interact without click
await expect(user).toBeFocused();

});
test('121',async({page})=>{
await page.goto('https://www.amazon.in');
//const search=page.getByRole('searchbox');
//await(search).click();
//await(search).focus();
//await expect(search).toBeFocused();
await page.getByRole('button',{name:'Go'}).first().focus();

});
//expect.poll
test('122',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2')
await page.getByRole('button',{name:'Start'}).click();
await expect.poll(async()=>{
return await page.locator('#finish').textContent();
},{timeout:10000}).toBe('Hello World!');


});
test('123',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
await page.getByRole('button',{name:'Start'}).click();
await expect(page.locator('#finish')).toHaveText('Hello World!');
});
test('124',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/notification_message_rendered');
await expect.poll(async()=>{
await page.getByRole('link',{name:'Click here'}).click();
return await page.locator('#flash').textContent();
},{timeout:20000}).toContain('unsuccesful');

});
test('125',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_content')
await expect.poll(async()=>{
return await page.locator('').textContent('')

}).toContain('')
});

//getbyalttext()
test('126',async({page})=>{
await page.goto('https://playwright.dev');
//await expect(page.getByAltText('playwright logo')).toBeVisible();
await expect(page.getByAltText('playwright logo')).toHaveAttribute('src','/img/playwright-logo.svg');

});

test('127',async({page})=>{
await page.goto('https://www.bikewale.com');
await page.getByAltText('TVS iQube').first().click();
await expect(page.getByAltText('TVS iQube',{exact:true}).first()).toBeHidden();
await page.getByRole('img',{name:'TVS iQube right side view'}).first().click();//prefer role if not alt
});
test('128',async({page})=>{
await page.goto('https://playwright.dev');
await expect(page.getByRole('img',{name:'Playwright logo'})).toBeVisible();
await expect(page.locator('[src="/img/playwright-logo.svg"]')).toHaveAttribute('src','/img/playwright-logo.svg');

});
///getbytestid();
test('129',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/nested_frames');//use this for html tree and css advance practice
await page.getByRole('button',{name:'Add Element'}).click();

});
test('130',async({page})=>{
await page.goto('https://www.amazon.in');
await page.getByRole('button',{name:'Continue Shopping'}).click();
//await page.getByLabel('Fresh Details').click();
await page.getByLabel('Open All Categories Menu').click();
//await page.getByRole('button',{name:'Close menu'}).click();
//await page.getByLabel('close menu',{exact:true}).click();
await page.locator('[aria-label="Close menu"]').click();
//await page.locator('#hmenu-close-icon').click();
//await page.getByRole('link',{name:'Fresh',exact:true}).click();
//await page.getByRole('button',{name:'Apply',exact:true}).click();
//await page.getByLabel('Apply').click();

});

//practice on locator
//getByRole();
test('131',async({page})=>{
await page.goto('https://saucedemo.com')
await page.getByRole('textbox',{name:'Username'}).fill('abhi');
await page.getByRole('textbox',{name:'Password'}).fill('939393');
await page.getByRole('button',{name:'Login'}).click();

});
//getByText();
test('132',async({page})=>{
await page.goto('https://saucedemo.com');
//await page.getByText('Username',{exact:true}).fill('abhi');
//await expect(page.getByText('Username',{exact:true})).toBeVisible();
await expect(page.getByPlaceholder('Username')).toBeVisible();//for hint in textbox or inputs getbytext will not work only getbyplaceholder work
await page.getByText('Login').click();

});
test('133',async({page})=>{
await page.goto('https://demoqa.com/text-box');
await expect(page.getByText('Full Name')).toBeVisible();
});
//getByLabel();
test('134',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
await page.getByLabel('Username').fill('abhi');
await expect(page.getByLabel('Username')).toBeVisible();
await page.getByText('Username',{exact:true}).focus();
});

//getbyalttext();
test('135',async({page})=>{
await page.goto('https://demoqa.com/broken');
await page.locator('img[src="/images/Toolsqa.jpg"]').click();
});

//getByTitle();
test('136',async({page})=>{
await page.goto('file:///c%3A/Users/abhis/OneDrive/Desktop/playwrightpractice/tests/practice.html');
await page.getByTitle('save').focus();

});
test('137',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.getByTestId('Username').fill('abhi');
await page.getByTestId('Password').fill('93939');
await page.getByTestId('Login-button').click();
});//getbytestid only work if html as data-testid not data-test
//css
test('138',async({page})=>{
await page.goto('https://www.saucedemo.com');
await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
await page.locator('.pricebar > button').click();
});
test('139',async({page})=>{
await page.goto('https://amazon.in');
const element=page.getByRole('button',{name:'Continue shopping'});
if(await element.isVisible()){
  await element.click();
}
await page.getByRole('searchbox').fill('men shirts branded');
await page.getByRole('button',{name:'Go',exact:true}).click();
await page.locator('.a-section a-spacing-base desktop-grid-content-view button').click();


});
//css parent child
test('140',async({page})=>{
await page.goto('https://www.saucedemo.com');
await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
//await page.locator('.inventory_item #add-to-cart-sauce-labs-backpack').click();
//await page.locator('.pricebar > #add-to-cart-sauce-labs-backpack').click();
//await page.locator('.inventory_item > #add-to-cart-sauce-labs-backpack').click();
//await page.locator('#add-to-cart-sauce-labs-backpack').click();
//await page.locator('.inventory_item_description > .pricebar > [data-test="add-to-cart-sauce-labs-backpack"]').click();
//await page.locator('.inventory_item_description [data-test="add-to-cart-sauce-labs-backpack"]').click();
//await page.locator('.inventory_item_description > .pricebar > button:first-child').click();//notworked nth
//await page.locator('.inventory_item_description > .pricebar > button').first().click();
//await page.locator('.inventory_item_description > .pricebar > button').last().click();
//await page.locator('.inventory_list > :nth-child(1)').click();
//await page.locator('[data-test="inventory-list"] > :first-child').click();
//await page.locator('.inventory_list > :first-child').click();//should not use ()after first-child
//await page.locator('[data-test="inventory-list"] > :last-child').click();
//await page.locator('.inventory_list > div:nth-of-type(2)').click();
//await page.locator('.inventory_list .pricebar > button:nth-of-type(1)').click();
//await page.locator('.inventory_item > .inventory_item_img > a:nth-of-type(1)').click();
//await page.locator('.inventory_item > .inventory_item_description > .inventory_item_label > div:nth-of-type(1)').click();
//await page.locator('.inventory_item > .inventory_item_description > .inventory_item_label > div').click();
//await page.locator('.inventory_list > div:first-of-type').click();
//await page.locator('.inventory_list > div:last-of-type').click();
//await page.locator('.inventory_item_img > a:only-child').click();
//await page.locator('.inventory_item_description > .pricebar button:only-child').click();
//await page.locator('[data-test$="backpack"]').click();
//await page.locator('[data-test^="backpack"]').click();
//await page.locator('[data-test*="backpack"]').click();
//await page.locator('[data-test^="add-to-cart"]').click();
//await page.locator('[data-test*="sauce"]').click();
//await page.locator('.btn.btn_primary.btn_small.btn_inventory[data-test="add-to-cart-sauce-labs-backpack"]').click();
await page.locator('#add-to-cart-sauce-labs-backpack[data-test="add-to-cart-sauce-labs-backpack"]').click();
});//add-to-cart-sauce-labs-backpack
//xpath();

test('141',async({page})=>{
await page.goto('https://www.saucedemo.com');
await page.getByRole('textbox',{name:'username'}).fill('standard_user');
await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
//await page.locator('button').click();//css
//await page.locator('//button').click();//xpath
//await page.locator('xpath=//button').click();
//await page.locator('#add-to-cart-sauce-labs-backpack').click();//css
//await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click();
//await page.locator('//div[@class="pricebar"]').click();
//await page.locator('//button[@data-test="add-to-cart-sauce-labs-backpack"]').click();//xpath
//await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();//css
//await page.locator('//tagname[text()="value"]');//xpath
//await page.locator('//button[text()="Add to cart"]').click();
//await page.locator('//div[text()="Sauce Labs Backpack"]').click();//xpath
//await expect(page.locator('//*[text()="$9.99"]')).toBeVisible();
//await page.locator('//div[text()="T-Shirt"]').click();
//await page.locator('//tag[text()=""]');//xpath syntax
//await page.locator('//tagname[contains(text(),"value")]');
//await page.locator('//tagname[contains(text(),"value")]');
//await page.locator('//div[contains(text(),"Backpack")]').click();
//await expect(page.locator('//div[contains(text(),"$9 . 99")]')).toBeVisible();
//console.log(await page.locator('//div[text()="$9.99"]').count());
//await expect(page.locator('//div[.="$9.99"]')).toBeVisible();
//await expect(page.getByText('$9.99')).toBeVisible();//best

//await page.locator('//tagname[text()="value"]');
//await page.locator('//tagname[contains(text(),"value")]');
//await page.locator('//button[contains(text(),"cart")]').click();
//await expect(page.locator('//div[contains(text(),"red light")]')).toBeVisible();
//await expect(page.locator('//div[contains(text(),"red light ")]')).toBeVisible();

///multiple attribute
await page.locator('//button[@class="btn btn_primary btn_small btn_inventory " and @id="add-to-cart-sauce-labs-backpack"]').click();
// in multiple class in xpath we use space instead of dot
await page.locator('//tagname[@attribute1="value1" and @attribute2="value2"]');
await page.locator('//tagname[@attribute1="value1" or @attribute2="value2"]');
});
//xpath parent
test('142',async({page})=>{
await page.goto('https://www.saucedemo.com');
await page.getByRole('textbox',{name:'username'}).fill('standard_user');
await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
//await page.locator('//div[@class="pricebar"]/..').focus();
//await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]/..').focus();// /.. used to find parent
//await page.locator('//button/..').focus();
//await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]/../../..').focus();

//child xpath
//await page.locator('//div[@class="pricebar"]/button').click();
//await page.locator('.pricebar > button').click();//css
//await page.locator('//div[@class="inventory_item_label"]/div').click();
//await page.locator('//a[@id="item_4_title_link"]/..').click();
await page.locator('//button/..').click();


});
//xpath silblings(/following-sibling::)
test('143',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
await page.locator('//label[text()="Username"]/following-sibling::input').fill('abhi');
await page.locator('//label[text()="Password"]/following-sibling::*').fill('143');
await page.locator('//button[@class="radius"]').click();

});
//xpath(preceding-sibling::)
test('144',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
await page.locator('//input[@name="username"]/preceding-sibling::*').focus();
await page.locator('//*[@name="password"]/preceding-sibling::*').focus();
// /following-sibling::
// /preceding-sibling::
// /following-siblings::
// /preceding-siblings::
});
//ancestor
test('145',async({page})=>{
await page.goto('https://www.saucedemo.com');
await page.getByRole('textbox',{name:'username'}).fill('standard_user');
await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
//await page.locator('//button/ancestor::a').focus();
//await page.locator('//button/ancestor::div[@class="pricebar"]').focus();
//await page.locator('//button/ancestor::*[last()]').focus();

// /descendant()

//await page.locator('//div[@class="pricebar"]/div').focus();
//await page.locator('//div[@class=""pricebar]/button').click();//faills because not a button is a directchild
//await page.locator('//div[@class="pricebar"]/descendant::button').click();//descendant descendant descendant
//await page.locator('//div[@class="inventory_item_label"]/descendant::div[@class="pricebar"]').focus();//it donot work because :: must be a child not a sibling
//('//tagname[locator]/descendant::tagname);

//start-with(); ('//tagname[contains(text(),"value")]')
//('//tagname[start-with(@attribute,"value"]');
//await page.locator('//div[starts-with(@class,"price")]').focus();//if u write start-with its fail because s must be there
//await page.locator('//div[starts-with(@class,"bar")]').focus();//fail
//await page.locator('//div[contains(@class,"bar")]').focus();
//await page.locator('//button[starts-with(@id,"add")]').click();
//await page.locator('//button[starts-with("add")]').click();//not worked it should be 2 arguments
//('//tagname[starts-with(attributes or text,"value")]')
//await page.locator('//button[starts-with(text(),"Add")]').click();
//await page.locator('//div[starts-with(text(),"Sauce")][1]').focus();
//await page.locator('(//div[starts-with(text(),"Sauce")])[1]').focus();
//await page.locator('(//div[starts-with(text(),"sauce")])[1]').focus();
//await page.locator('(//button[starts-with(text(),"Add")])[2]').click();
//last()
await page.locator('(//button[starts-with(text(),"Add")])[last()]').click();

});

test('146',async({page})=>{
await page.goto('https://www.saucedemo.com');
await page.getByRole('textbox',{name:'username'}).fill('standard_user');
await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
//await page.locator('.inventory_item').locator('button').first().click();
//await page.locator('.inventory_item').first().locator('button').click();
//await page.locator('.inventory_item').first().locator('div[class="inventory_item_price"]').focus();
//await page.locator('.inventory_item div[class="inventory_item_price"]').first().focus();
//await page.locator('.inventory_item_label').first().locator('div[class="inventory_item_name "]').focus();
//filter:hasText practice
// await page.locator('.inventory_item').filter({hasText:"Sauce Labs Backpack"}).getByRole('button',{name:"Add to cart"}).click();                      
// await page.locator('.inventory_item').filter({hasText:"Sauce Labs Bike Light"}).getByRole('button',{name:"Add to cart"}).click();
// await page.locator('.inventory_item')
// .filter({hasText:"Sauce Labs Bolt T-Shirt"})
// .getByText('Add to cart').click();
// await page.locator('.inventory_item')
// .filter({hasText:"T-Shirt"}).
// locator('button').nth(1)
// .click();

//has filter practicing
// await page.locator('.inventory_item').filter({has:page.locator('button[id="add-to-cart-sauce-labs-backpack"]')})
// .getByRole('button')
// .click();

// await page.locator('.inventory_item').filter({has:page.locator('[name="add-to-cart-sauce-labs-bike-light"]')})
// .getByRole('button',{name:"Add to cart"})
// .click();

// await page.locator('.inventory_item')
// .filter({has:page.locator('.inventory_item_description',{hasText:"Backpack"})})
// .getByRole('button',{name:"Add to cart"})
// .click();

// await page.locator('.inventory_item_description')
// .filter({has:page.locator('.inventory_item_name',{hasText:"Bike light"})})
// .getByRole('button',{name:'Add to cart'})
// .click();



//await page.locator('').filter({hasText:""}).filter({has:page.locator('',{hasText:""})}).filter({has:page.locator('')})

// const Name='Backpack';
// const button='Add to cart';
// await page.locator('.inventory_item_description')
// .filter({has:page.locator('.inventory_item_name',{hasText:Name})})
// .getByRole('button',{name:button})
// .click();



//dynamic with css
// const buttonid='.inventory_item_name';
// await page.locator('.inventory_item_description')
// .filter({has:page.locator(`${buttonid}`,{hasText:'Bike light'})})
// .getByRole('button',{name:'Add to cart'}).click();

const buttonid='div[id="inventory_item_name"]';
await page.locator('.inventory_item_description')
.filter({has:page.locator(buttonid,{hasText:'Bike light'})})
.getByRole('button',{name:'Add to cart'})
.click();

});

//action
//db;click();
test('147',async({page})=>{
await page.goto('https://demoqa.com/buttons');
await page.getByRole('button',{name:'Double Click Me'}).dblclick();
// await page.getByRole('button',{name:'Right Click Me'}).dblclick();//fail

});

//right click();
test('148',async({page})=>{
await page.goto('https://demoqa.com/buttons');
 await page.getByRole('button',{name:'Right Click Me'}).click({button:"right"});
//.click({button:'rigth});.click({button:'right'});
await page.getByRole('button',{name:'Click Me',exact:true}).click({button:'left'});
});

//hover();
test('149',async({page})=>{
await page.goto('https://demoqa.com/tool-tips');
await page.getByRole('button',{name:'Hover me to see'}).hover();
await expect(page.getByText('You hovered over the Button')).toBeVisible();
//.hover();
});

//clear();
test('150',async({page})=>{
await page.goto('https://demoqa.com/text-box');
const name=await page.getByRole('textbox',{name:'Full Name'});
await(name).fill('abhishek');
await(name).clear();
await expect(name).toBeEmpty();

});

//press()
test('151',async({page})=>{
await page.goto('https://www.google.com')
await page.getByRole('combobox').fill('playwright');
await page.getByRole('combobox').press('Enter');
await expect(page).toHaveURL('Playwright');
});
//tab
test('152',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.getByRole('textbox',{name:'Username'}).fill('abhishek');
await page.getByRole('textbox',{name:'Username'}).press('Tab');
await expect(page.getByRole('textbox',{name:'Password'})).toBeFocused();

});
//shift=tab
test('153',async({page})=>{
await page.goto('https://www.saucedemo.com/');
const have=page.getByRole('textbox',{name:'Password'});
await(have).fill('abhishek');
await(have).press('Shift+Tab');
await expect(page.getByRole('textbox',{name:'Username'})).toBeFocused();

});
//escape
test('154',async({page})=>{
await page.goto('https://jqueryui.com/dialog/');
// await page.getByRole('button',{name:'Close'}).click();
await page.keyboard.press('Escape');
//await page.keybord.press('Escape');

});
//arrowdown
// test('155',async({page})=>{
// await page.goto('https://jqueryui.com/autocomplete/');
// const more=page.getByRole('textbox',{name:'Tag'});
// await(more).fill('a');
// await(more).press('ArrowDown');
// await(more).press('Enter');
test('155',async({page})=>{
await page.goto('https://www.wikipedia.org/');
const name=page.getByRole('searchbox');
await(name).fill('a');
await(name).press('ArrowDown');
await(name).press('ArrowDown');
await(name).press('ArrowDown');
await(name).press('ArrowUp');
await(name).press('Enter');
});
test('156',async({page})=>{
await page.goto('https://demoqa.com/text-box/');
await page.getByRole('textbox',{name:'Full Name'}).fill('abhishek');
await page.getByRole('textbox',{name:'Full Name'}).press('Backspace');
await page.getByRole('textbox',{name:'Full Name'}).press('Backspace');
const name=page.getByRole('textbox',{name:'Full Name'});
await(name).press('ArrowLeft');
await(name).press('ArrowLeft');
await(name).press('ArrowLeft');
await(name).press('Delete');
await(name).press('Delete');
await page.getByRole('textbox',{name:'Full Name'}).press('Delete');
});
test('157',async({page})=>{
await page.goto('https://demoqa.com/text-box/');
const move=page.getByRole('textbox',{name:'Full Name'});
const name=page.getByRole('textbox',{name:'name@example.com'});
await(move).fill('abhishek');
await(move).press('Home');
await(move).press('End');
await(move).press('Control+A');
await(move).press('Control+C')
//await(name).click();
await(name).press('Control+V');

});

test('158',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/checkboxes');
await page.getByRole('checkbox').first().focus();
await page.getByRole('checkbox').first().press('Space');
await expect(page.getByRole('checkbox').first()).toBeChecked();

});

//dropdown nate and custom
test('159',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dropdown')
await page.getByRole('combobox').selectOption('Option 1');//value
await page.getByRole('combobox').selectOption({label:'Option 2'});//label
await page.getByRole('combobox').selectOption({index:1});//index
});
test('160',async({page})=>{
await page.goto('https://practice.expandtesting.com/dropdown');
await page.locator('#dropdown').selectOption({value:'2'});
await page.locator('#dropdown').selectOption('Option 1');
// await page.getByLabel('Elements per Page').selectOption('11');
// await page.locator('#country').selectOption('India');

});
test('161',async({page})=>{
await page.goto('https://letcode.in/dropdowns')
await page.getByLabel('Select the apple using visible text').selectOption('Apple');
await page.getByLabel("Select your super hero's").selectOption({label:'Superman'});

});
//custom dropdown
test('162',async({page})=>{
await page.goto('https://demoqa.com/select-menu')
await page.locator('#react-select-2-input').click();
//await page.getByRole('option',{name:'Group 1, option 2'}).click();
await page.getByText('Group 1, option 1').click();

});
//drag and drop
test('163',async({page})=>{
await page.goto('https://demoqa.com/droppable');
//await page.getByText('Drag Me').first().dragTo(page.getByText('Drop Here').first());
await page.locator('#draggable').dragTo(page.locator('#simpleDropContainer > #droppable'));
});
test('164',async({page})=>{
await page.goto('https://jqueryui.com/droppable/');
await page.locator('#draggable').dragTo(page.locator('#droppable'));

});
//setinputfiles()
test('165',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/upload');
await page.locator('#file-upload').setInputFiles(["tests/files/image_e39c9c24.png","tests/files/image_e39c9c24.png"]);
await page.locator('#file-upload').setInputFiles([]);

});
test('166',async({page})=>{
await page.goto('https://demoqa.com/text-box/');
await page.getByRole('textbox',{name:'Full Name'}).focus();
await page.getByRole('textbox',{name:'Full Name'}).blur();

});
test('167',async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form');
await page.getByRole('textbox',{name:'First Name'}).focus();
await page.keyboard.type('abhishek');
 await page.getByRole('button',{name:'Submit'}).scrollIntoViewIfNeeded();
 await page.getByRole('button',{name:'Submit'}).click();
});
test('168',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/large')
//await page.locator('.row-50 .cloumn-9').scrollIntoViewIfNeeded();
await page.getByRole('cell',{name:'50.12'}).scrollIntoViewIfNeeded();
await page.getByRole('cell',{name:'50.12'}).dblclick();
//scrollintoviewifneeded scrollintoviewifneeded

});
test('169',async({page})=>{
// await page.goto('https://www.flipkart.com');
// await page.keyboard.press('');
await page.goto('https://example.com');
await page.mouse.click(500,300);


});

//dialog
test('170',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
page.once('dialog',async dialog=>{
  expect(dialog.type()).toBe('prompt')
  expect(dialog.message()).toBe('I am a JS prompt')
  console.log(dialog.type())
console.log(dialog.message())
await dialog.accept('abhishek');
//await dialog.dismiss();
//console.log(dialog.message());
})
await page.getByRole('button',{name:'Click for Js prompt'}).click();
// page.on('dialog',async dialog=>{
// await dialog.accept()
// await dialog.dismiss()
// await dialog.accept('abhishek')
// // console.log(dialog.message())
// });

// page.on('dialog',async dialog=>{
// await dialog.accept()//ok
// await dialog.dismiss()//cancel
// await dialog.accept('...')//message entering
// type-alert,confirm,prompt;
// console.log(dialog.message())//it print
// console.log(dialog.type())//it print type name
// expect(dialog.type()).toBe('')
// expect(dialog.message()).toBe('')


// })

// page.on('dialog',async dialog=>{
// await dialog.accept()
// await dialog.dismiss()
// await dialog.accept('')
// console.log(dialog.type())
// console.log(dialog.message())
// expect(dialog.message()).toBe('')
// expect(dialog.type()).toBe('')
});

test('171',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
page.on('dialog',async dialog=>{
//expect(dialog.type()).toBe('confirm')
await dialog.accept('abhi')
//await dialog.dismiss();
})
//await page.getByRole('button',{name:'click for JS Confirm'}).click();
await page.getByRole('button',{name:'click for JS prompt'}).click();

});
//iframes
test('172',async({page})=>{
await page.goto('https://jqueryui.com/button/')
const frame=page.frameLocator('.demo-frame');
//await page.getByRole('button',{name:'A button element'}).dblclick();
//await frame.getByRole('button',{name:'A button element'}).click();
//await frame.locator('.ui-button.ui-corner-all.ui-widget').click();
// await frame.getByRole('heading',{name:'Widget Buttons'}).locator('..').getByRole('button',{name:'A button element'}).click();
//.locator('..') is a parent finder like /.. xpath but we use only in chaining
await frame.getByRole('button',{name:'A submit button'}).click();
});
test('173',async({page})=>{
await page.goto('https://jqueryui.com/dialog');
const frame=page.frameLocator('.demo-frame');
await frame.getByTitle('Close').click();

});

test('174',async({page})=>{
await page.goto('https://jqueryui.com/selectmenu');
const frame=page.frameLocator('.demo-frame');
await frame.locator('#speed-button').click();
// await frame.getByRole('combobox').click();
//await frame.getByText('Slow').click();
// await frame.getByLabel('Slow').click();
await frame.getByRole('option',{name:'Slow',exact:true}).click();
});
// //nested
// test('174',async({page})=>{
// await page.goto('https://')
// const frame=page.frameLocator('');
// await frame.getByRole('button',{name:'login'})

// const outer=page.frameLocator('');
// const inner=outer.frameLocator('');
// await inner.getByRole('button'.{name:'login'});

// });
//multiple tabs
test('175',async({page})=>{
await page.goto('https://qaplayground.com/practice/tabs-windows')
const[popup]=await Promise.all([
page.waitForEvent('popup'),page.getByRole('link',{name:'Open in New Tab'}).click()
])
//await popup.getByRole('button',{name:'Open Tab A'}).click()
await popup.getByTestId('tw-tab-a').click()

});
//multiple tab
//const[variable name]=await promise.all([
//page.waitForEvent('popup'),action

// ])
//dialog
//page.on('dialog',async dialog=>{
// await dialog.accept()
// await dialog.dismiss()
// })
//frames
//constframe=page.framelocator('')
//await frame.locator()
test('176',async({browser})=>{
  const context=await browser.newContext();
  const page=await context.newPage();
  //await context.tracing.start();
await page.goto('https://www.amazon.in');
const element=page.getByRole('button',{name:'Continue shopping'})
if(await element.isVisible()){
  await element.click();
}
await page.getByRole('searchbox').fill('oneplus N6x');
await page.keyboard.press('Enter');
const product= page.getByRole('listitem').filter({hasText:'Oneplus N6x | 4gb+64gb'});
const[newpage]=await Promise.all([
context.waitForEvent('page'),
//page.getByText('N6x | 4GB+128GB').first().click()
product.getByRole('link').first().click()
//page.getByRole('link',{name:'N6x | 4GB+128GB'}).nth(4).click()
])
await newpage.getByRole('button',{name:'Add to cart'}).click();
//await context.tracing.stop({path:"trace.zip"})
//await context.close()
//await expect(page.locator)
});


test('177',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/download');
const[download]=await Promise.all([
page.waitForEvent('download'),page.getByRole('link',{name:'My dailies.jpg'}).click()
])
console.log(await download.suggestedFilename());

});
test('178',async({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://httpbin.org/cookies');
await context.addCookies([{
name:"username",
value:"standard",
domain:"httpbin.org",
path:"/"

}])
console.log(await context.cookies());
await context.clearCookies();
});

test('179',async({page})=>{
//await page.goto('https://the-internet.herokuapp.com/login');
await page.goto('https://www.bikewale.com');
//await page.screenshot({path:"screenshots/login-page.png"})
// await page.screenshot({path:"screenshots/full-page.png",fullPage:true});
// await page.getByRole('button',{name:'Search'}).screenshot({path:'screenshots/specific.png'});
await page.getByRole('textbox').screenshot({path:'screenshots/specific.png'});

});
test('180',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
await page.getByRole('textbox',{name:'username'}).pressSequentially('abhishek',{delay:200});
});
test('181',async({page})=>{
await page.goto('https://www.amazon.in');
await page.getByRole('searchbox').pressSequentially('lap',{delay:800});


});
//calendar
test('182',async({page})=>{
await page.goto('https://practice.softwaretestingmentor.com/calendar');
// await page.getByTestId('native-date').fill('2026-11-11');
// await page.getByTestId('datetime-input').fill('2025-11-11T11:11')
// await page.getByTestId('jqui-datepicker').click();
// await page.locator('#ui-datepicker-div').getByTitle('Next').click();//getByRole('link',{name:'Next'}).click();
// await page.getByTestId('jqui-datepicker').getByRole('link',{name:'Next'}).click();
// await page.locator('#ui-datepicker-div').getByRole('link',{name:'15'}).click();
// await page.locator('.ui-datepicker-calendar').getByRole('link',{name:'11'}).click();
await page.getByTestId('range-start').fill('2026-06-15');
await page.getByTestId('range-end').fill('2026-11-11');
await page.getByTestId('calc-range-btn').click();
});
//slider
test('183',async({page})=>{
// await page.goto('https://www.w3schools.com/howto/howto_js_rangeslider.asp?utm');
// await page.getByRole('slider').nth(1).fill('70');
await page.goto('https://www.equalweb.com/academy/patterns/slider.html?utm')
const slider=page.getByRole('slider',{name:'volume'});
await slider.focus();
await slider.press('PageUp');
await slider.press('PageDown');
await slider.press('End');
await slider.press('Home');
await slider.press('ArrowRight');

});
//tables
test('184',async({page})=>{
await page.goto('https://bstackdemo.com');
// await page.getByTestId('book-row').filter({hasText:'The Hobbit'}).getByTestId('btn-edit-book').click();
// const row=page.getByTestId('book-row').filter({hasText:'The Hobbit'}).locator('td').nth(2);
//await expect(row).toContainText('J.R.R. Tolkien');
//await expect(row).toHaveText('Fantasy');
// const name=await row.innerText();
// console.log(name);
//await page.getByRole('columnheader',{name:'Book Author'}).click();
await page.pause();

});
//pagination
test('185',async({page})=>{
await page.goto('https://qaplayground.com/practice/data-table');
//await page.getByTestId('pagination-page-2').click();
for(let i=1;i<=5;i++){
const row=page.getByTestId('book-ro').filter({hasText:'The Clean Code'});
if(await row.isVisible()){
console.log('founded');
break;
}
await page.getByTestId('pagination-next').click();

}

await page.locator('#good')
});

await page.getbytext('Harish').click

