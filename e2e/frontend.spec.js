test.describe('Resource Mgmt CRUD Frontend Tests', () => {
  test('Create Resource', async ({ page }) => {
    await page.goto(BASE_URL);
    const resourceName = 'Projector-chromium';
    // Open the Add Resource modal
    await page.locator('button:has-text("Add Resource")').click();
    // Fill in the resource details
    await page.locator('#name').fill(resourceName);
    await page.locator('#location').fill('Room 101');
    await page.locator('#description').fill('HD Projector');
    await page.locator('#owner').fill('admin@example.com');
    // Accept the confirmation dialog when it appears
    page.once('dialog', dialog => dialog.accept());
    // Submit the new resource
    await page.locator('button:has-text("Add New Resource")').click();
    // Wait for the modal to close
    await page.locator('#resourceModal').waitFor({
      state: 'hidden',
      timeout: 10000,
    });
    // Locate the newly created resource in the table
    const row = page.locator('#tableContent tr', {
      hasText: resourceName,
    });
    // Verify that the new resource is displayed
    await expect(row).toBeVisible();
  });
});