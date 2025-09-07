import{test,expect} from '@playwright/test';
test('Practice Form Filling',async({page})=>{

await page.goto('https://demoqa.com/automation-practice-form')
const pageTitle = await page.title();
console.log('PAGE TITLE IS ',pageTitle)

await expect(page).toHaveTitle('DEMOQA')
await expect(page).toHaveURL('https://demoqa.com/automation-practice-form')

await expect (await page.locator('#firstName')).toBeVisible();
await expect (await page.locator('#firstName')).toBeEmpty();
await expect (await page.locator('#firstName')).toBeEditable();
await expect (await page.locator('#firstName')).toBeEnabled();

await page.getByPlaceholder('First Name').fill('Virat')
await page.locator('#lastName').fill('Kohli')
await page.locator('//*[@id="userEmail"]').fill('viratkohli@gmail.com')


await page.locator('#genterWrapper > div.col-md-9.col-sm-12 > div:nth-child(1) > label').check();

await expect(page.locator('#genterWrapper > div.col-md-9.col-sm-12 > div:nth-child(1) > label')).toBeChecked();
await expect(page.locator('#genterWrapper > div.col-md-9.col-sm-12 > div:nth-child(1) > label').isChecked()).toBeTruthy();

//await expect(page.locator('//*[@id="genterWrapper"]/div[2]/div[2]/label').isChecked()).toBeFalsy();
//await expect(page.locator('#genterWrapper > div.col-md-9.col-sm-12 > div:nth-child(3) > label').isChecked()).toBeFalsy();

await page.getByPlaceholder('Mobile Number').fill('9497987456');

const year = "2020"
const month = "November"
const date ="5"

await page.locator('#dateOfBirthInput').click()

while(true)
{
    const currentMonthYear = await page.locator('.react-datepicker__current-month').textContent()
    const [currentMonth, currentYear] = currentMonthYear.split(" ");
    if(currentYear==year && currentMonth==month)
    {
        break;
    }

    await page.locator('.react-datepicker__navigation--previous').click()
}

const dates = await page.$$('.react-datepicker__day')
for(const dt of dates)
{
    if(await dt.textContent()==date)
    {
        await dt.click();
        break;
    }
}

await page.locator('#subjectsContainer input').fill('i');
await page.waitForSelector('//*[@id="subjectsContainer"]/div[2]/*')
const subjects = await page.$$("//div/div/div[contains(@id,'react-select-2-option')]")
for (let option of subjects)
{
    const value = await option.textContent()                    
    console.log(value);                               
    if(value.includes('Accounting'))
    {
        await option.click()
        break;
    }
}


// await page.locator('#hobbiesWrapper > div.col-md-9.col-sm-12 > div:nth-child(1) > label').check();

const checkBoxloc = [
          '#hobbiesWrapper > div.col-md-9.col-sm-12 > div:nth-child(1) > label',
          '#hobbiesWrapper > div.col-md-9.col-sm-12 > div:nth-child(2) > label',
          '#hobbiesWrapper > div.col-md-9.col-sm-12 > div:nth-child(3) > label'
];

for(let locators of checkBoxloc)
{
    await page.locator(locators).check();
    await expect(await page.locator(locators).isChecked()).toBeTruthy();
}

await page.locator('//*[@id="uploadPicture"]').setInputFiles("C:\\Users\\hp\\Downloads\\DON’T CHASE.png")

await page.getByPlaceholder('Current Address').fill('Delhi abcd efg hij kl mno pq rstuv wxyz')


await page.locator('#state').click()
await page.locator('#react-select-3-option-1').click()

await page.locator('#city').click()
await page.locator('#react-select-4-option-2').click()

//await page.getByRole('button',{type:'Submit'}).click()

await page.locator('//*[@id="submit"]').click();

await page.waitForTimeout(3000)

await page. locator("//table[@class='table table-dark table-striped table-bordered table-hover']").screenshot({path:'C:\\Users\\hp\\Desktop\\New folder (3)\\playwrightAutomation\\tests\\screenshots'+Date.now()+'Formfillingscreenshot.png'})

await page.waitForTimeout(3000);

})