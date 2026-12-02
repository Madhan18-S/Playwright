import { test, expect } from "@playwright/test";
import testData  from '../data/logindata.json' with {type: 'json'}




// json
test('sauce demo',async({page})=>{

    await page.goto(testData.url.prod)
    await page.getByPlaceholder('Username').fill(testData.user.username)
    await page.getByPlaceholder('Passwsord').fill(testData.user.password)
    await page.locator('[name="login-button"]').click()

})