import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage{
    async verifypage(url: string): Promise<void> {

        await expect(this.page).toHaveURL(url)
        console.log('I am Inside Product page')
    }

    
    // readonly page:Page;
    readonly addToCartBtn:Locator;
    readonly cartBadgeValue: Locator;
    readonly cartLink:Locator;

    constructor(page:Page){
       super(page)
        this.addToCartBtn=page.locator('')
        this.cartLink=page.locator('')
        this.cartBadgeValue=page.locator('')
    }
}