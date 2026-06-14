import { test, expect } from '@playwright/test';

test('TodoMVC Locators and Assertions Demo', async ({ page }) => {
  // Set custom timeout to accommodate the added step delays
  test.setTimeout(45000);

  // 1. Navigate to TodoMVC
  await page.goto('https://demo.playwright.dev/todomvc');
  await page.waitForTimeout(3000);

  // 2. Locate the input field using getByPlaceholder
  const todoInput = page.getByPlaceholder('What needs to be done?');
  
  // Assert the input is empty and visible initially
  await expect(todoInput).toBeEmpty();
  await expect(todoInput).toBeVisible();
  await page.waitForTimeout(3000);

  // 3. Fill and add tasks (Actions: fill, press)
  await todoInput.fill('Learn Playwright Locators');
  await todoInput.press('Enter');
  await page.waitForTimeout(3000);

  await todoInput.fill('Learn Web-First Assertions');
  await todoInput.press('Enter');
  await page.waitForTimeout(3000);

  await todoInput.fill('Run Playwright UI Mode');
  await todoInput.press('Enter');
  await page.waitForTimeout(3000);

  // 4. Locate todo items (Locators: getByTestId, filter)
  const todoItems = page.getByTestId('todo-item');
  
  // Assert we have exactly 3 todo items in the list
  await expect(todoItems).toHaveCount(3);
  
  // Assert specific items have correct text (Assertions: toHaveText)
  await expect(todoItems).toHaveText([
    'Learn Playwright Locators',
    'Learn Web-First Assertions',
    'Run Playwright UI Mode',
  ]);
  await page.waitForTimeout(3000);

  // 5. Complete a task (Locators & Actions: locating toggle checkbox and clicking it)
  // We can filter the todo items by text, find the checkbox inside, and check it
  const secondTodo = todoItems.filter({ hasText: 'Learn Web-First Assertions' });
  const checkbox = secondTodo.getByRole('checkbox', { name: 'Toggle Todo' });
  
  await checkbox.check();
  await page.waitForTimeout(3000);

  // Assert the checkbox is now checked (Assertions: toBeChecked)
  await expect(checkbox).toBeChecked();

  // Assert the item has the "completed" CSS class (Assertions: toHaveClass)
  await expect(secondTodo).toHaveClass(/completed/);
  await page.waitForTimeout(3000);

  // 6. Assert "items left" count (Locators: getByText)
  const itemsLeft = page.getByText('2 items left');
  await expect(itemsLeft).toBeVisible();
  await page.waitForTimeout(3000);

  // 7. Click filter link (Locators: getByRole)
  const completedFilter = page.getByRole('link', { name: 'Completed' });
  await completedFilter.click();
  await page.waitForTimeout(3000);

  // Assert only 1 item is visible now in the filtered view
  await expect(todoItems).toHaveCount(1);
  await expect(todoItems.first()).toHaveText('Learn Web-First Assertions');
  await page.waitForTimeout(3000);

});
