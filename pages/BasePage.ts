import { Page,expect } from "@playwright/test";

export abstract class BasePage{
    readonly page:Page;

    constructor(page:Page){
        this.page=page
    }

    // constructor(page:Page){}

    abstract verifypage(url:string):void;
    
}
//  export abstract class Basepage {
//     readonly page:Page;

//     constructor(page:Page){
//         this.page=page
//     }

//     abstract verifypage(url:string):void {}
    
//  }

// await expect(page).toHaveurl('link')
// class student{
//     // name:string;
//     constructor(private name:string){}
// }

