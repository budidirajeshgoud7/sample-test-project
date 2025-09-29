import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('link', { name: 'Hello, sign in Account & Lists' }).click();
  await page.getByRole('textbox', { name: 'Enter your mobile number or' }).click();
  await page.getByRole('textbox', { name: 'Enter your mobile number or' }).fill('rajesh@yopmail.com');
  await page.getByRole('textbox', { name: 'Enter your mobile number or' }).press('Enter');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('nani2erk');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.locator('iframe[title="verification puzzle"]').contentFrame().locator('iframe[title="Challenge Verification"]').contentFrame().locator('iframe[title="Verification challenge"]').contentFrame().locator('iframe[title="Visual challenge"]').contentFrame().getByRole('button', { name: 'Visual challenge. Audio' }).click();
  await page.locator('iframe[title="verification puzzle"]').contentFrame().locator('iframe[title="Challenge Verification"]').contentFrame().locator('iframe[title="Verification challenge"]').contentFrame().locator('iframe[title="Visual challenge"]').contentFrame().getByRole('button', { name: 'Image 2 of' }).click();
  await page.goto('https://www.amazon.in/ap/signin?arb=ec739fa1-6396-410e-bb81-b83a9e2cab26&claimToken=eyJ6aXAiOiJERUYiLCJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.msHtjpkzJQ-L2ygD3N5q11AY2b5sX5vEwLwkUAbCa3kQeyvUOteYHBG6w4Jv0webpokaBnLiGcsXSXCvIhYc2DHNuW3kbOaUfRMQbyyruOUBDWU-60RXy8Of4FikRJJKZqu0eFywjTbl_usndpBjpA0YIGuRkfn2j_0JoZ9Tl337vyusdZKUH5cUV_qHs4ZyU_vaEFOjZyUJkPmc9d7VmuEd9geDXJ3DYJNPn7-VphSOMaWWVyuwmMQ-HkvQSAVGMDXVAdhUtz3C2kKXwh7_Dr7Be6z80QB4GMI80n4kus5rmEYLTnKvILurXeSfrE5PO4GlvSSJK8_8jov5CvuDUw.UrrWY0NDlDQ6lER3.WUd0LyAbjU1pMwq1ENm20hHwyF6EZ6lAZZx6yYMoInuZgQfVVjtHiLX9UNZl_y8MvT-jSg8QvqTmHzc2oUUT2iuUU0wRbjfCmYj8d0r2Uq894FQT7tJO3HjvSO08mWe-pcWXNE577yXa-jm-QxS4W85ob1_rC5NRr7606CYc8Lg-qi3k1A5zAxI8yyLYDiCnrnQKr6dr_0F0A2va_Re4_zNTJ_UuEAzSx1niiVHjwNbtdH2bBk1GD8-CZQz3qdHbpaDsLoiBBSSM2gPNWFh_JLo1f4dmYBEtKG7RCUu3eE-oc1p9GuUQkizED4GLZvUGH5pRT3t_3Y3j-2NLdoAUcDoI5nIlkzjKwmMpEV-ZM7YI9bMV-TiOTDZz3fXoyzT-ntcLpulP8wXuw7LRSL8z0eReTUeXDyB5t1xdXjej2I_ItCaC0A_xJXqiJLq1mTPUMbHRgihYcUbVtvciEdiXBlqjnG8MfsQxjFSHXXCTh89MO42xEjV0E97ZT_ctXaSZ-lnBlAdHXfwzaLpo_H8S7NcaGvoxilhTISfdaHYs_JjjAF35OUvylrHdMnha8YNJUVAl5Z5NmKEXrlIaHK62bBoNLeZTkACT0t5CgOw93zXDls2WkfehKiDupvp99PaBRdVd1I5Jz47tScge6OzJnYgAQngG2s4XW1j2I61GNV2nyrtSkHAa3fjIlUUej5R_g6CnFte4uTBpkqW08nDKUsHpQl5MmJY3DCA2yCUPX51-efRWrWGN_sY9Tu6lro7ihmGMsplBHm9e1VO7mGfCX8x7OOipP1VPUxl5_QRzArgiPdD3kyoM6vG36HHFTM_gxhe_XHts_i1vrSjqRGmmWFpqtEnDdAZFGvhB54sJw6x2kuRYcdFMCge_6K3KektVUAk9tO1HCFGafO8S8jqh4w-IPLoiZmDqtl1RUe1nWIccRkBMEGEUcQsQYHCZODw8pKVFRkCW9865iq4jRmVeLHW5SQD9Neb_kQSWhnVb6iCpy0cRasyjvotVhTQLJo20mBX8lovDMb_hPRWaX8CB0UxvCx5Ms4TWFYi0Wc1bU6GTGVFMXZvB7ZIjqBLgvzt6MCfa9RGRNFU.eNfaZvZRkvXTd4wx8NWU-g&intercept=false');
  await page.getByText('There was a problem Your').click();
  await expect(page.locator('#auth-error-message-box')).toContainText('Your password is incorrect');
});