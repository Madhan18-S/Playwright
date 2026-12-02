// import{test,expect} from '@playwright/test'
// import { LoginPage } from '../Pages/LoginPage'
// import { ProductPage } from '../Pages/ProductPage';
import { test } from '../fixtures/fixture';


test('pom', async ({ loginpage, productPage }) => {

    // const loginpage= new LoginPage(page);

    // const productpage=new ProductPage(page);
    

    // await loginpage.navigate()
    await loginpage.navigate()

    await loginpage.verifypage('https://www.saucedemo.com/')
    // loginpage.userName=page.getByPlaceholder('User-name')   cannot reassign properites and if use private we cannot acces outside
    
    await loginpage.login()

    // await productpage.verifypage('https://www.saucedemo.com/inventory.html')
    await productPage.verifypage('https://www.saucedemo.com/inventory.html')

    // await productpage.

    

})

