import {test, expect} from '@playwright/test';
import { LoginPage } from '~/pageObjects/loginPage';

test.describe('Login Test @smoke ', () => {
    test('should login successfully with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.launchUrl();
        await loginPage.fillUserName('Admin');
        await loginPage.fillPassword('admin123');
        await loginPage.clickSubmitButton();
        await expect(page).toHaveURL(/dashboard/);
        await page.waitForTimeout(5000)
    });
});