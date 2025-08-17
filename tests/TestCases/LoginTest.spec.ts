import { test, expect, chromium } from '@playwright/test';

const url = 'https://www.saucedemo.com/';

test.describe('Login Test' , () => {
    test('Verify login successful', async ({ page }) => {
        // Đặt thời gian chờ mặc định cho tất cả hành động của Playwright (như click, fill, expect, ...) là 10 giây
        await page.setDefaultTimeout(10*1000);

        // Navigate to the login page and wait until the first response is received from the server (commit stage).
        await page.goto(url, {waitUntil : 'commit'})

        const usernameInput = page.locator('#user-name');
        await usernameInput.fill('standard_user');
        await page.waitForTimeout(1000);

        const passwordInput = page.locator('#password');
        await passwordInput.fill('secret_sauce');
        await page.waitForTimeout(1000);

        const loginBtn = page.locator('#login-button');
        await loginBtn.click();

        // Verify that the current page URL is exactly the inventory page after successful login
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    })

    test('Verify login fails with incorrect password', async ({ page }) => {
        // Đặt thời gian chờ mặc định cho tất cả hành động của Playwright (như click, fill, expect, ...) là 10 giây
        await page.setDefaultTimeout(10*1000);

        // Navigate to the login page and wait until the first response is received from the server (commit stage).
        await page.goto(url, {waitUntil : 'commit'})

        const usernameInput = page.locator('#user-name');
        await usernameInput.fill('standard_user');
        await page.waitForTimeout(1000);

        const passwordInput = page.locator('#password');
        await passwordInput.fill('123456');
        await page.waitForTimeout(1000);

        const loginBtn = page.locator('#login-button');
        await loginBtn.click();

        // Verify error message is displayed after login failure
        const errorMessage = page.locator('h3[data-test="error"]');
        await expect(errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');

        // Verify URL after login failure
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    })
})