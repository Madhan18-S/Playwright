import { test, expect } from '@playwright/test'


test('Selenium site', async ({ page }) => {

    await page.goto('https://bixitacademy.com/SeleniumPracticePage.html')

    /*

    await expect(page.getByRole('heading',{name:'Selenium WebDriver Practice Playground'})).toBeVisible()

    await expect(page.getByRole('heading',{name:'Selenium WebDriver Practice Playground'})).toBeVisible()

    await expect(page.getByRole('heading',{name:'TextBox, Button, and Links'})).toBeVisible()

    await page.getByPlaceholder('Enter Username').fill('Madhan')

    await page.getByPlaceholder('Enter Password').fill('madhan1234')

    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('button',{name:'Login'}).click()

    await expect(page.getByRole('link',{name:'Go to Google'})).toBeVisible()

    await expect(page.getByRole('link',{name:'Go to Google'})).toBeVisible()

    await expect(page.locator('.note').first()).toHaveText('Practice: sendKeys, click, getText, and link navigation.')

    await expect(page.locator('.note').first()).toHaveText('Practice: sendKeys, click, getText, and link navigation.')
    
    await expect(page.locator('.note').first()).toBeVisible()

    await expect(page.getByRole('heading',{name:'Dropdowns'})).toBeVisible()

    // await page.getByText('--Select Country--').selectOption('--Select Country--')

    await page.locator('#country').selectOption('india')

    await page.locator('#country').selectOption('usa')

    await page.locator('#country').selectOption('uk')

    // // await page.pause()

    // await expect(page.locator('.note').nth(1)).toContainText('Implicit, Explicit, and Fluent')

    await expect(page.locator('.note').nth(1)).toContainText('Practice: Select by visible text, value, and index.')
    
    await expect(page.getByRole('heading',{name:'Radio Buttons & Checkboxes'})).toBeVisible()

    await expect(page.getByText('Gender:')).toBeVisible()

    // await page.getByLabel('Male').check()

    await expect(page.getByText('Skills:')).toBeVisible()

    
    await page.locator('[value="java"]').check()

    await page.locator('[value="python"]').check()

    

    await expect(page.locator('.note').nth(2)).toHaveText('Practice: isSelected, click multiple options.')

    await expect(page.getByRole('heading',{name:'Synchronization'})).toBeVisible()

    await expect(page.getByRole('heading',{name:'Synchronization'})).toHaveText('Synchronization')

    await page.getByRole('button',{name:'Load Dynamic Content'}).click()

    await expect(page.locator('#dynamic')).toBeVisible() 

    await expect(page.locator('.note').nth(3)).toHaveText('Practice: use Implicit, Explicit, and Fluent Wait until text is loaded.')

    await expect(page.getByRole('heading',{name:'Alerts'})).toBeVisible()

    await expect(page.getByRole('heading',{name:'Alerts'})).toHaveText('Alerts')

    await page.getByRole('button',{name:'Show Alert'}).click()

    await page.getByRole('button',{name:'Show Confirm'}).click()

    await page.getByRole('button',{name:'Show Prompt'}).click()

    await expect(page.locator('.note').nth(4)).toBeVisible()

    await expect(page.locator('.note').nth(4)).toHaveText('Practice: switchTo().alert() for accept, dismiss, sendKeys, and getText.')

    await expect(page.getByRole('heading', { name: 'Frames' })).toBeVisible()

    // await expect(page.getByRole('heading',{name:'Frames'})).toHaveText('Frames')

    const frame = await page.frameLocator('iframe')

    await expect(frame.getByAltText('Bix').first()).toBeVisible()

    // await expect(frame.getByRole('button', { name: 'Call me' })).toBeVisible()

    await expect(page.locator('.note').nth(5)).toHaveText('Practice: switchTo().frame() and back to default content.')

    await expect(page.locator('.note').nth(5)).toBeVisible()

    await expect(page.locator('.note').nth(5)).toHaveText('Practice: switchTo().frame() and back to default content.')

    await expect(page.getByRole('heading',{name:'Windows'})).toBeVisible()

    await expect(page.getByRole('heading',{name:'Windows'})).toHaveText('Windows')

    await expect(page.getByRole('button',{name:'Open New Window'})).toBeVisible()

    await expect(page.locator('.note').nth(6)).toBeVisible()

    await expect(page.getByRole('heading',{name:'Mouse & Keyboard Actions'})).toBeVisible()

    await expect(page.locator('#drag')).toHaveText('Drag Me')

    await page.locator('#drag').dragTo(page.locator('#drop'))

    // await page.locator('#drag').dragTo(page.locator('#drop'))

    await page.getByPlaceholder('Type here for keyboard actions').fill('Hello....')

    await expect(page.locator('.note').nth(7)).toBeVisible()

    await expect(page.getByRole('heading',{name:'File Upload & Download'})).toBeVisible()

    await expect(page.locator('#fileUpload')).toBeVisible()

    await expect(page.getByRole('link',{name:'Download Sample File'})).toBeVisible()

    await expect(page.locator('.note').nth(8)).toHaveText('Practice: sendKeys(filePath) for upload, validate file download.')
    
    await expect(page.getByRole('heading',{name: 'Screenshots Section'})).toBeVisible()
    
    await expect(page.locator('#screenshotTarget')).toHaveText('This section can be used to capture screenshots with Selenium.')

    await expect(page.locator('.note').nth(9)).toHaveText('Practice: takeScreenshot() method on this element or full page.')

    await expect(page.getByRole('heading',{name:'JavaScriptExecutor Targets'})).toBeVisible()

    await expect(page.getByText('Scroll down to find hidden text.')).toBeVisible()*/

    await expect(page.getByText('Hidden Text for Scrolling')).toBeVisible()

    await expect(page.getByText('Hidden Text for Scrolling')).toBeHidden()

    await page.getByText('Hidden Text for Scrolling').isHidden()

    /*await page.getByRole('button',{name:'Click to Highlight'}).click()

    await expect(page.locator('.note').nth(10)).toHaveText('Practice: scrollIntoView, executeScript for clicks, highlights.')

    await expect(page.getByRole('heading', { name: 'Dynamic Elements & AJAX' })).toBeVisible()

    await page.getByRole('button', { name: 'Load AJAX Data' }).click()

    await expect(page.getByRole('columnheader',{name:'ID'})).toBeVisible()

    await expect(page.getByRole('cell', { name: 'John' })).toBeVisible();

    await expect(page.getByRole('cell', { name: 'Jane' })).toBeVisible();

    await expect(page.getByRole('cell', { name: 'Mike' })).toBeVisible();*/

    
})
