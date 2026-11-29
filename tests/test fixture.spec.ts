
import{test}from"../fixtures";

test('anna',async({loginn1,loginn2})=>{
await Promise.all([
 loginn1.goto(),
loginn2.goto()
]);

await Promise.all([
 loginn1.login('standard_user','secret_sauce'),
loginn2.login('standard_user','secret_sauce')
]);



});


