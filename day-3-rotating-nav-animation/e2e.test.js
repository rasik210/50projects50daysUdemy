import { expect, test } from 'vitest';

test('landing page has three divs', async () => {
    const divCount = document.querySelectorAll('div').length;
    expect(divCount).toBe(3);
});