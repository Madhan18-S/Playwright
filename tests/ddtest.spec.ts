import { test,expect } from "@playwright/test"

import { loginData } from "../test-data/login-data"

// import { loginData } from "../test-data/login-data"

//array of objects
for (const user of loginData) {

    test(`sauce demo ${user.testcaseName}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/')
        await page.getByPlaceholder('Username').fill(user.userName)
        await page.getByPlaceholder('Password').fill(user.password)
        await page.getByRole('button', { name: 'Login' }).click()
        await expect(page).toHaveURL(user.expectedURL)

        if (!user.shouldLogin) {
            await expect(page.locator('[data-test="error"]')).toContainText(user.expectederror)
        } 

    })

}


// import { test,expect } from "@playwright/test"
// import { loginData } from "../test-data/login-data"

//array of objects


// test(`sauce demo login`, async ({ page }) => {

//     const user= loginData[2]

//     await page.goto('https://www.saucedemo.com/')

//     await page.getByPlaceholder('Username').fill(user.userName)

//     // await page.getByPlaceholder('Username').fill(loginData[0].userName)
    
//     await page.getByPlaceholder('Password').fill(user.password)

//     await page.getByRole('button', { name: 'Login' }).click()

//     await expect(page).toHaveURL(user.expectedURL)

//     if (!user.shouldLogin) {
//         await expect(page.locator('[data-test="error"]')).toContainText(user.expectederror)
//     } 

// })

