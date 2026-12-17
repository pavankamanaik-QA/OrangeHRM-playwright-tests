import { Page, expect } from "@playwright/test";
import { OrangeHRM_Demo_URL}  from "../utils/initializeUserData";

export class LoginPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    private get usernameInput() {
        return this.page.locator('input[name="username"]');
    }

    private get passwordInput(){
        return this.page.locator('input[name="password"]');
    }

    private get submitButton(){
        return this.page.locator('button[type="submit"]');
    }

    async launchUrl(){
        await this.page.goto(`${OrangeHRM_Demo_URL}`);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('load');
    }

    async fillUserName(username: string){
        await this.usernameInput.fill(username);
    }

    async fillPassword(password: string){
        await this.passwordInput.fill(password);
    }

    async clickSubmitButton(){
        await this.submitButton.click();
    }
}