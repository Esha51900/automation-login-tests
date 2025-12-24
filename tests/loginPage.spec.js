import { test, expect } from '@playwright/test';
import { loginPage } from '../Pages/loginPage';

test.describe('Login', () => {
let login;

test.beforeEach('goto login page',async({page})=>{
    // create object
    login = new loginPage(page);
    // goto login page
    await login.gotoLoginPage();
})

test('Login with valid credentials', async({ page })=>{
    // enter valid username and password
    await login.login('standard_user', 'secret_sauce');
    // check correct page is opened
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

});

test('Show error with invalid credentials', async({ page })=>{
    // enter invalid username and password
    await login.login('wrong username', 'wrong password');
    // check error msg show
    await expect(login.errorMessage).toBeVisible();
});

test('Shows error when username and password are empty', async({ page })=>{
    // leave  username and password fields empty
    await login.login('', '');
    // check error msg show
    await expect(login.errorMessage).toBeVisible();
});

})

