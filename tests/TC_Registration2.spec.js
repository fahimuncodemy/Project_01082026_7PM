// import {test, expect} from '@playwright/test';
import {RegistrationPage} from '../pageObject/RegistrationPage';
import {EntryPage} from '../pageObject/EntryPage';
import {HomePage} from '../pageObject/HomePage';
import {AccountPage} from '../pageObject/AccountPage';
import {Actions} from '../pageObject/Actions';
import data from '../Utils/registerData.json';
import {customTest as test,expect} from '../Fixtures/testfixture';

for(const userData of data){
    test.skip('Data Driven User Registration '+ userData.Username, async ({page}) => {
        const entryPage = new EntryPage(page);
        const homePage = new HomePage(page);
        const registrationPage = new RegistrationPage(page);
        const accountPage = new AccountPage(page);
        const actions= new Actions(page);

        await test.step('Open the application and navigate to the registration page', async () => {
        await entryPage.gotoURL('https://medintion.com/'); // Replace with the actual URL
        await actions.clickElement(entryPage.browseButton);
        await page.waitForTimeout(1000);
        await actions.clickElement(homePage.joinUsBtn);
        await page.waitForTimeout(1000);
        })

        await test.step('Fill the registration form with user data and submit', async () => {
        await actions.selectOption(registrationPage.dropGrp, userData.Role);
        await page.waitForTimeout(1000);
        await actions.fillInput(registrationPage.BussName, userData.BussName);
        await page.waitForTimeout(1000);
        await actions.fillInput(registrationPage.Username, userData.Username);
        await page.waitForTimeout(1000);
        await actions.fillInput(registrationPage.UserEmail, userData.UserEmail);
        await page.waitForTimeout(1000);
        await actions.fillInput(registrationPage.UserPass, userData.UserPass);
        await page.waitForTimeout(1000);
        await actions.fillInput(registrationPage.confPass, userData.UserPass);
        await page.waitForTimeout(1000);
        await actions.clickElement(registrationPage.agreeTick);
        await page.waitForTimeout(1000);
        await actions.clickElement(registrationPage.registerBtn);
        await page.waitForTimeout(4000);
        })

        await test.step('Verify the account page displays the correct user information', async () => {

        const accountHeading = await actions.getText(accountPage.accHeading);
        const roleName = await actions.getInputValue(accountPage.roleName);
        const profileName = await actions.getText(accountPage.profileName);

        await expect(accountHeading).toContain(userData.BussName);
        await expect(roleName).toContain(userData.BussName);
        await expect(profileName).toContain(userData.Username);
        })

        await page.waitForTimeout(4000);
    });
}

test('User Registration with Fixture', async ({page, testData}) => {
    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    const actions= new Actions(page);

    await test.step('Open the application and navigate to the registration page', async () => {
    await entryPage.gotoURL('https://medimention.com/'); // Replace with the actual URL
    await actions.clickElement(entryPage.browseButton);
    await page.waitForTimeout(1000);
    await actions.clickElement(homePage.joinUsBtn);
    await page.waitForTimeout(1000);
    })

     await test.step('Fill the registration form with user data and submit', async () => {
    await actions.selectOption(registrationPage.dropGrp, testData.UserRole);
    await actions.fillInput(registrationPage.BussName, testData.BussName);
    await actions.fillInput(registrationPage.Username, testData.UserName);
    await actions.fillInput(registrationPage.UserEmail, testData.Email);
    await actions.fillInput(registrationPage.UserPass, testData.Password);
    await actions.fillInput(registrationPage.confPass, testData.Password);
    await actions.clickElement(registrationPage.agreeTick);
    await actions.clickElement(registrationPage.registerBtn);
    await page.waitForTimeout(4000);
     })

     await test.step('Verify the account page displays the correct user information', async () => {
    const accountHeading = await actions.getText(accountPage.accHeading);
    const roleName = await actions.getInputValue(accountPage.roleName);
    const profileName = await actions.getText(accountPage.profileName);

    await expect(accountHeading).toContain(testData.BussName);
    await expect(roleName).toContain(testData.BussName);
    await expect(profileName).toContain(testData.UserName);
     })
    await page.waitForTimeout(4000);
})