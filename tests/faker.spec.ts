import{ test, expect} from '@playwright/test';

import { faker } from '@faker-js/faker';

// import { faker } from '@faker-js/faker';
//  let  name = 'sriram'


// const firstName = faker.person.firstName()
// const lastName= faker.person.lastName()
// const zipcode = faker.location.zipCode()
// const email = faker.internet.email()
// const password = faker.internet.password()

// console.log(firstName)
// console.log(lastName)
// console.log(zipcode)
// console.log(password)
// console.log(email)

test.only('Sauce Demo Faker Data', async ({ page }) => {

    const firstName=faker.person.firstName('female')

    const lastName=faker.person.lastName('male')

    const zipcode=faker.location.zipCode('600###')

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill('standard_user')

    await page.getByPlaceholder('Password').fill('secret_sauce')

    await page.getByRole('button',{name:'Login'}).click()

    await page.locator('#add-to-cart-sauce-labs-backpack').click()

    await page.locator('[data-test="shopping-cart-link"]').click()

    await page.locator('#checkout').click()

    await page.getByPlaceholder('First Name').fill(firstName)

    await page.getByPlaceholder('Last Name').fill(lastName)

    await page.getByPlaceholder('Zip/Postal Code').fill(zipcode)

    await page.getByRole('button',{name:'Continue'}).click()

 
})


test('Sauce Demo Faker Data2', async ({ page }) => {

    const firstName=faker.person.firstName('male')

    const lastName=faker.person.lastName('female')

    const zipcode=faker.location.zipCode('600###')

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill('standard_user')

    await page.getByPlaceholder('Password').fill('secret_sauce')

    await page.getByRole('button',{name:'Login'}).click()

    await page.locator('#add-to-cart-sauce-labs-bike-light').click()

    await page.locator('[data-test="shopping-cart-link"]').click()

    await page.locator('#checkout').click()

    await page.getByPlaceholder('First Name').fill(firstName)

    await page.getByPlaceholder('Last Name').fill(lastName)

    await page.getByPlaceholder('Zip/Postal Code').fill(zipcode)

    await page.getByRole('button',{name:'Continue'}).click()

 
})
