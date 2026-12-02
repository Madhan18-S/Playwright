import { test as base } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { ProductPage } from "../Pages/ProductPage";

type MyFixture = {
    loginpage: LoginPage;
    productPage: ProductPage;
};

export const test = base.extend<MyFixture>({
    loginpage: async ({ page }, use) => {
        const loginpage = new LoginPage(page);
        await use(loginpage);
    },
    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page);
        await use(productPage);
    },
});

export { expect } from "@playwright/test";