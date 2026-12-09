// API Mocking

import { test, expect } from '@playwright/test';

interface userProfile{
    id: number;
    name: string;
    role:'Admin'| 'User';
}

test('Mock User Profile', async ({ page }) => {
    const mockUser: userProfile = {
        id: 101,
        name: 'mona',
        role: 'Admin'
    };

    await page.route('https://example.com/', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'text/html',
            body: '<html><body></body></html>'
        });
    });

    await page.route('**/api/user-profile', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(mockUser)
        });
    });

    await page.goto('https://example.com');

    const response = await page.evaluate(async () => {
        const result = await fetch('/api/user-profile');
        return result.json();
    });

    expect(response).toEqual(mockUser);
});
