import {test, expect} from '@playwright/test';
import {RegistrationPage} from '../pageObject/RegistrationPage';
import {EntryPage} from '../pageObject/EntryPage';
import {HomePage} from '../pageObject/HomePage';
import {AccountPage} from '../pageObject/AccountPage';
import {Actions} from '../pageObject/Actions';

test.skip('User Registration Test', async ({page}) => {
    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);

    const testUsername = `testuser${Date.now()}`;
    await entryPage.gotoURL('https://medimention.com/'); // Replace with the actual URL
    await page.waitForTimeout(2000);
    await entryPage.clickBrowseButton();
    await page.waitForTimeout(2000);
    await homePage.signUp();
    await page.waitForTimeout(2000);
    await registrationPage.registerUser('Blood Bank', 'Test Business', testUsername, `myAssumption${Date.now()}@example.com`, 'password', 'password');
    await page.waitForTimeout(4000);

    const accountHeading = await accountPage.getAccountHeading();
    const roleName = await accountPage.getRoleName();
    const profileName = await accountPage.getProfileName();

    await expect(accountHeading).toContain('Test Business');
    await expect(roleName).toContain('Test Business');
    await expect(profileName).toContain(testUsername);

    await page.waitForTimeout(4000);
})

test('User Registration using Action class', async ({page}) => {
    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    const actions= new Actions(page);

    const testUsername = `testuser${Date.now()}`;
    const testEmail = `my${Date.now()}@abc.com`;
    await entryPage.gotoURL('https://medimention.com/'); // Replace with the actual URL
    await actions.clickElement(entryPage.browseButton);
    await page.waitForTimeout(1000);
    await actions.clickElement(homePage.joinUsBtn);
    await page.waitForTimeout(1000);
    await actions.selectOption(registrationPage.dropGrp, 'Blood Bank');
    await page.waitForTimeout(1000);
    await actions.fillInput(registrationPage.BussName, 'Test Business');
    await page.waitForTimeout(1000);
    await actions.fillInput(registrationPage.Username, testUsername);
    await page.waitForTimeout(1000);
    await actions.fillInput(registrationPage.UserEmail, testEmail);
    await page.waitForTimeout(1000);
    await actions.fillInput(registrationPage.UserPass, 'password12345');
    await page.waitForTimeout(1000);
    await actions.fillInput(registrationPage.confPass, 'password12345');
    await page.waitForTimeout(1000);
    await actions.clickElement(registrationPage.agreeTick);
    await page.waitForTimeout(1000);
    await actions.clickElement(registrationPage.registerBtn);

    const accountHeading = await actions.getText(accountPage.accHeading);
    const roleName = await actions.getInputValue(accountPage.roleName);
    const profileName = await actions.getText(accountPage.profileName);

    await expect(accountHeading).toContain('Test Business');
    await expect(roleName).toContain('Test Business');
    await expect(profileName).toContain(testUsername);

    await page.waitForTimeout(4000);
})