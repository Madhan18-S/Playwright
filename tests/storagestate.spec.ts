// //  storage state -- we can store data and we can use our own data with the use of json file

// // auth.json -- file can save the login information use whenever we need it

// // cookies -- network we can see API response 
// // Application  we can see cookies where the informations are stored

// import { test, expect,BrowserContext, Page } from "@playwright/test";


import { test, expect, BrowserContext, Page } from '@playwright/test';

// // BrowserContext -- Isolated Browser - every session have unique context - No pages Interconected

// // describe -- group the related test cases

test.describe('Storage State', () => {

    let webcontext: BrowserContext;
    let page: Page;

    test.beforeAll('Before All', async ({ browser }) => {   //beforeAll -- it excecute only once before all the test cases
        // browser -- fresh browser
        // test.setTimeout(600000)
           
        const context = await browser.newContext()   // newContext -- fresh browser
        const setupPage = await context.newPage()   //newPage -- create new page
         // await page.goto('')
        await setupPage.goto('/')
        await setupPage.getByPlaceholder('Username').fill('standard_user')
        await setupPage.getByPlaceholder('Password').fill('secret_sauce')
        await setupPage.getByRole('button', { name: 'Login' }).click()
        // await setupPage.waitForLoadState('networkidle')
        await expect(setupPage).toHaveURL(/inventory.html/)

        await context.storageState({ path: 'auth.json' })

        // await context.storageState({path:'auth.json'})

        await context.close();

        webcontext = await browser.newContext({ storageState: 'auth.json' })

    })
   //reuse login credentials
    test.beforeEach('Logged In Already with storage State', async ({ }) => {

        page = await webcontext.newPage();
        await page.goto('/inventory.html')  // no login screen appairs

    })

    test('Actual Test',async({})=>{
            await page.locator('#add-to-cart-sauce-labs-backpack').click();
            await page.locator('.shopping_cart_link').click()
    })

    test('Actual Test2',async({})=>{
            await page.locator('#add-to-cart-sauce-labs-bike-light').click();
            await page.locator('.shopping_cart_link').click()
    })
    

    
    test.afterEach('LoggedOut', async ({ }) => {


        await page.close();
        // await page.context().close();

    })

})

