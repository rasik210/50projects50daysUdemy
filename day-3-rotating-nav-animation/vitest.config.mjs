import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
    test: {
        browser: {
            enabled: true,
            provider: playwright(),
            baseURL: 'http://localhost:5173',
            instances: [
                {
                    browser: 'chromium',
                    viewport: {
                        width: 1731,
                        height: 432
                    },
                    headless: false
                }
            ],
            commands: {
                openLandingPage: async (context) => {
                    const page = await context.context.newPage();
                    await page.goto('http://localhost:5173');
                    return await page.locator('div').count();
                }
            }
        }
    }
});