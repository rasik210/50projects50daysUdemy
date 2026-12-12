import { expect, test } from 'vitest';
import { commands } from 'vitest/browser';

test('landing page has three divs', async () => {
    const divCount = await commands.openLandingPage();
    expect(divCount).toBe(3);
});