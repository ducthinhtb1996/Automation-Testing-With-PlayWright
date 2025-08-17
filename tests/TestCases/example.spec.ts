import { test, expect, chromium } from '@playwright/test';

test.describe('Login feauture', () => {
  test('Demo Tcs 1', async ({ page }) => {    
    await page.goto('http://localhost:3000/signin', { waitUntil: 'commit'});

    // Refresh page
    await page.reload();

    // Fill inthe username field
    // const username = page.locator('//input[@name="username"]');
    const username = page.getByLabel('username');
    await username.fill('Heath93');

    // Fill inthe password field
    const password = page.locator('//input[@name="password"]');
    await password.fill('s3cret');

    // Compare value
    await expect(username).toHaveValue('Heath93');

    // Check có tồn tại element? (time tối đa 3s)
    await expect(username).toBeVisible({timeout : 3000})

    // Click Sign In
    // const signInBtn = page.locator('//button[@data-test="signin-submit"]');
    const signInBtn = page.getByRole('button', {name : 'Sign In'});
    await signInBtn.click();

    // Dừng code trong vòng 3s
    await page.waitForTimeout(3000);

    await page.pause();

  })

  test('Demo Iframe', async({ page })=> {
        await page.goto('https://practice-automation.com/iframes/');
        await page.waitForTimeout(2000);
        const iframe = page.frameLocator('#iframe-1');
        await iframe.getByRole('link', {name: 'Get started'}).click();
        
        await page.pause();
    })

      test('Demo Alert', async({ page })=> {
        await page.goto('https://demo.automationtesting.in/Alerts.html');

        await page.getByRole('button', {name : 'click the button to display an  alert box:'});

        await page.waitForTimeout(2000);
        
        await page.pause();
    })

});