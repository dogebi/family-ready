// 다국어 질문·수량 계산·위험 안내·오프라인 사용을 검증합니다.
const {test,expect}=require('@playwright/test');
for(const lang of ['ko','zh','ja','en'])test('complete family plan '+lang,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await page.locator('#language').selectOption(lang);
 await page.locator('#question .buttons button').last().click();await expect(page.locator('#error')).not.toBeEmpty();
 await page.locator('#home').selectOption('0');await page.locator('#people').fill('4');await page.locator('#days').fill('7');await page.locator('#city').fill('<script>alert(1)</script>');
 await page.locator('#question .buttons button').last().click();await page.locator('#water').fill('20');await page.locator('#meals').fill('10');await page.locator('#question .buttons button').last().click();
 for(let i=2;i<6;i++){for(const group of await page.locator('.choice').all())await group.locator('button').first().click();await page.locator('#question .buttons button').last().click();}
 await expect(page.locator('#plan')).toBeVisible();await expect(page.locator('.metric').first()).toContainText('112');await expect(page.locator('.metric').first()).toContainText('92');await expect(page.locator('.metric').last()).toContainText('84');await expect(page.locator('#plan .alert')).toBeVisible();
 await page.locator('#note-0').fill('FM test');await page.reload();await expect(page.locator('#note-0')).toHaveValue('FM test');
 await page.locator('#search').fill('AGI');await page.locator('#ask').click();await expect(page.locator('#answer')).not.toBeEmpty();
 const download=page.waitForEvent('download');await page.locator('#plan .buttons button').last().click();expect((await download).suggestedFilename()).toBe('family-ready-'+lang+'.json');
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 expect(errors).toEqual([]);
});
test('offline reload after caching',async({page,context})=>{await page.goto('/');await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBeTruthy();await context.setOffline(true);await page.reload();await expect(page.locator('#title')).not.toBeEmpty();});
test('danger warning clears when both answers are no',async({page})=>{await page.goto('/');await page.evaluate(()=>{const x=JSON.parse(localStorage.getItem('family-ready-v1'));x.step=5;localStorage.setItem('family-ready-v1',JSON.stringify(x));});await page.reload();const groups=page.locator('.choice');await groups.nth(0).locator('button').first().click();await expect(page.locator('#immediate')).toBeVisible();await groups.nth(0).locator('button').last().click();await groups.nth(1).locator('button').last().click();await expect(page.locator('#immediate')).toHaveCount(0);});
