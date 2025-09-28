import { test, expect, request } from '@playwright/test';

test('Validate product JSON API for Future‑Proof Anti‑Aging', async () => {
  // 1. Create an API context
  const apiContext = await request.newContext();

  // 2. Hit the JSON endpoint
  const response = await apiContext.get(
    'https://curology.com/page-data/products/future-proof-anti-aging/page-data.json'
  );

  // 3. Validate the response status
  expect(response.status()).toBe(200);           // Expect HTTP 200 OK
  expect(response.ok()).toBeTruthy();            // Shortcut for 2xx status

  // 4. Parse and validate the JSON
  const json = await response.json();

    expect(json.result.pageContext.metaTitle).toBeCloseTo('HydroTret Rx | Prescription Tretinoin Formula for Smoother Ski');
 
  console.log(json)
 
});
