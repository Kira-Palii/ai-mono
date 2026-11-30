// tests/saucedemo.spec.js
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce';
const BACKPACK_ADD = '[data-test="add-to-cart-sauce-labs-backpack"]';
const BACKPACK_REMOVE = '[data-test="remove-sauce-labs-backpack"]';

// Допоміжна функція: логін під потрібним користувачем
async function login(page, username, password = PASSWORD) {
  await page.goto(URL);
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');
}

test.describe('Логін', () => {
  test('TC1: успішний логін standard_user', async ({ page }) => {
    await login(page, 'standard_user');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC2: невірний пароль показує помилку', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');
    await expect(page.locator('[data-test="error"]')).toContainText(
      'do not match any user'
    );
  });

  test('TC3: заблокований користувач не може увійти', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(page.locator('[data-test="error"]')).toContainText(
      'locked out'
    );
  });
});

test.describe('Кошик', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'standard_user');
  });

  test('TC4: додавання товару в кошик', async ({ page }) => {
    await page.click(BACKPACK_ADD);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('TC5: видалення товару з кошика', async ({ page }) => {
    await page.click(BACKPACK_ADD);
    await page.click(BACKPACK_REMOVE);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});

test.describe('Каталог', () => {
  // Допоміжна функція: перевірка, що ціни відсортовані за зростанням
  async function getPrices(page) {
    const texts = await page.locator('.inventory_item_price').allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }

  test('TC6: сортування за ціною low to high (standard_user)', async ({ page }) => {
    await login(page, 'standard_user');
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');
    const prices = await getPrices(page);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  // ОЧІКУВАНО ВПАДЕ: це і є знайдений баг problem_user
  test('TC9: сортування за ціною (problem_user) - пошук багу', async ({ page }) => {
    await login(page, 'problem_user');
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');
    const prices = await getPrices(page);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});

test.describe('Оформлення замовлення', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'standard_user');
    await page.click(BACKPACK_ADD);
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
  });

  test('TC7: успішне оформлення замовлення', async ({ page }) => {
    await page.fill('#first-name', 'Test');
    await page.fill('#last-name', 'User');
    await page.fill('#postal-code', '01001');
    await page.click('#continue');
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText(
      'Thank you for your order!'
    );
  });

  test('TC8: порожня форма checkout показує помилку', async ({ page }) => {
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toContainText(
      'First Name is required'
    );
  });
});
