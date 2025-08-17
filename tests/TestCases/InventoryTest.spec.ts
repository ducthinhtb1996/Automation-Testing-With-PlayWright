import { test, expect, chromium } from '@playwright/test';
const url = 'https://www.saucedemo.com/';

test.describe('Inventory Page', () => {
    test('2. Confirm that the product list contains exactly 6 item', async ({ page }) => {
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
        await page.waitForTimeout(1000);

        // Confirm that the product list contains exactly 6 item
        // const addToCartBtn = page.getByRole('button', {name : 'Add to cart'});
        const inventoryItemName = page.locator('.inventory_item_name');
        await expect(inventoryItemName).toHaveCount(6);

    })

    test('3. Confirm that each product in the list displays ít price', async ({ page }) => {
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
        await page.waitForTimeout(1000);

        // Lấy danh sách tên sản phẩm và g
        const inventoryItemPrice = page.locator('.inventory-item-price');
        const inventoryItemName = page.locator('.inventory_item_name');

        // So sánh xem số lượng giá có bằng với số lượng sản phẩm không
        const countItemPrice = inventoryItemPrice.count();
        const countItemName = inventoryItemName.count();
        await expect(countItemName).toBe(countItemPrice);
    })

    test('4. Confirm that the product is successfully added to the cart', async ({ page }) => {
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
        await page.waitForTimeout(1000);

        // Thêm sản phẩm vào giỏ hàng
        const addToCartBtn = page.getByRole('button', {name : 'Add to cart'}).first();
        const inventoryItemName = page.locator('.inventory_item_name').first();
        // Click Add to cart button
        addToCartBtn.click();
        // Check button Romve có hiển thị hay không 
        await expect(page.getByRole('button', {name : 'Remove'}).first()).toBeVisible();

        // Click cart icon
        const cartBtn = page.locator('.shopping_cart_container');
        await cartBtn.click();

        // Xác nhận đã di chuyển tới cart
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        await page.waitForTimeout(1000);

        const cartItemName = page.locator('.inventory_item_name');

        // xác nhận mapping tên sản phẩm
        await expect(await inventoryItemName.textContent()).toBe(await cartItemName.textContent());
        
    })
})