import { test } from 'vitest';
import { commands } from 'vitest/browser';

test('opens the landing page', async () => {
    await commands.openLandingPage();
});