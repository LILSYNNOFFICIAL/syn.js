import { expect, test } from '@playwright/test';

test('both adapters render the shared GLB fixture through WebGL2 fallback', async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });

  // Force the compatibility path so this test does not depend on WebGPU
  // availability on the hosted CI runner.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'gpu', {
      configurable: true,
      value: undefined
    });
  });

  await page.goto('/');
  const webgl2Available = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  });
  expect(webgl2Available, 'Chromium must expose WebGL2 for this fallback test').toBe(true);

  const stage = page.locator('#stage');
  const status = page.locator('#status-message');
  const backend = page.locator('#backend-badge');
  const canvas = stage.locator('canvas');

  await expect(status).toContainText('Scene and shared GLB fixture loaded');
  await expect(stage).toHaveAttribute('data-glb-loaded', 'true');
  await expect(canvas).toBeVisible();
  await expect(backend).toHaveText('THREE.JS');

  await page.locator('#renderer-select').selectOption('babylon');
  await page.waitForFunction(() => {
    const value = document.querySelector('#backend-badge')?.textContent;
    return value === 'BABYLON WEBGL2' || value === 'ERROR';
  }, { timeout: 90_000 });
  if (await backend.textContent() === 'ERROR') {
    const errorText = await page.locator('#error-panel').textContent();
    throw new Error(`Babylon initialization failed: ${errorText}\nConsole errors: ${consoleErrors.join(' | ')}\nPage errors: ${pageErrors.join(' | ')}`);
  }
  await expect(backend).toHaveText('BABYLON WEBGL2');
  await expect(status).toContainText('Scene and shared GLB fixture loaded');
  await expect(stage).toHaveAttribute('data-glb-loaded', 'true');
  await expect(canvas).toBeVisible();

  await page.locator('#renderer-select').selectOption('three');
  await expect(backend).toHaveText('THREE.JS', { timeout: 90_000 });
  await expect(status).toContainText('Scene and shared GLB fixture loaded');
  await expect(stage).toHaveAttribute('data-glb-loaded', 'true');
  await expect(canvas).toBeVisible();

  await expect(canvas).toHaveCount(1);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});


test('a superseded Three.js load cannot replace the active Babylon canvas', async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'gpu', { configurable: true, value: undefined });
  });
  let releaseFirstFixture;
  let signalFirstFixture;
  const firstFixtureRequested = new Promise((resolve) => { signalFirstFixture = resolve; });
  const firstFixtureGate = new Promise((resolve) => { releaseFirstFixture = resolve; });
  let fixtureRequests = 0;
  await page.route('**/assets/synjs-sample.glb.b64', async (route) => {
    fixtureRequests += 1;
    if (fixtureRequests === 1) {
      signalFirstFixture();
      await firstFixtureGate;
    }
    await route.continue();
  });

  await page.goto('/');
  await firstFixtureRequested;
  await page.locator('#renderer-select').selectOption('babylon');
  await expect(page.locator('#backend-badge')).toHaveText('BABYLON WEBGL2', { timeout: 90_000 });
  await expect(page.locator('#stage')).toHaveAttribute('data-glb-loaded', 'true');
  releaseFirstFixture();
  await page.waitForTimeout(250);
  await expect(page.locator('#backend-badge')).toHaveText('BABYLON WEBGL2');
  await expect(page.locator('#stage canvas')).toHaveCount(1);
  await expect(page.locator('#stage')).toHaveAttribute('data-glb-loaded', 'true');
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
