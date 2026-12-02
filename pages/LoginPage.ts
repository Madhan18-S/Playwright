import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

// export class LoginPage{

//     readonly page:Page;
//     readonly userName:Locator;
//     readonly password:Locator;
//     readonly LoginBtn:Locator

//     constructor(page:Page){

//         this.page=page;
//         this.userName=page.getByPlaceholder('Username')
//         this.password=page.getByPlaceholder('Password')
//         this.LoginBtn=page.locator('.submit-button')
//     }

//     async navigate(){

//         await this.page.goto('https://www.saucedemo.com/')
//     }

//     async login(){


//         await this.userName.fill('standard_user')
//         await this.password.fill('secret_sauce')
//         await this.LoginBtn.click()
//     }
// // }

export class LoginPage extends BasePage {

    // basepage-- parent calss  // loginpage -- child class

   private readonly userName: Locator;
   private readonly password: Locator;
   private readonly LoginBtn: Locator;                              // login page can access basepage properties


    constructor(page: Page) {

        super(page)    // call parent class constructor
        this.userName = page.getByPlaceholder('Username')
        this.password = page.getByPlaceholder('Password')
        this.LoginBtn = page.locator('.submit-button')
    }

    async navigate() {

        await this.page.goto('https://www.saucedemo.com/')
    }

    async login() {


        await this.userName.fill('standard_user')
        await this.password.fill('secret_sauce')
        await this.LoginBtn.click()


    }
   override async verifypage(url: string): Promise<void> {

        await expect(this.page).toHaveURL(url)
        console.log('I am inside Login Page')

    }
}