import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
    test: {
        browser: {
            enabled: true,
            provider: playwright(),
            instances: [
                {
                    browser: 'chromium',
                    viewport: {
                        width: 1731,
                        height: 432
                    },
                    headless: false
                }
            ]
        }
    }
});