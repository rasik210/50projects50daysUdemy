import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
    test: {
        browser: {
            enabled: true,
            provider: playwright(),
            testerHtmlPath: './index.html',
            instances: [
                {
                    browser: 'chromium',
                    viewport: {
                        width: 1731,
                        height: 432
                    },
                }
            ],
        }
    }
});