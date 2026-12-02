import { test, expect} from '@playwright/test';
import { Excelreader } from '../utils/excelReader.js';


test("name",async({page})=>{
    

    const users: any=Excelreader.getData('login')

    for(const user of users){
        
        await page.goto('https://www.saucedemo.com/')
        await page.getByPlaceholder('Username').fill(user.username)
        await page.getByPlaceholder('Password').fill(user.password)
        await page.locator('[name="login-button"]').click()
    }
})