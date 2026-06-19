import {test,expect} from '@playwright/test'
import {faker} from '@faker-js/faker'
test('multiples transacciones', async({page}) =>{
    await page.goto('http://127.0.0.1:5500/login.html')
    await page.locator('input#username').fill('user')
    await page.locator('input#password').fill('pass')
    await page.locator("//button[@type= 'submit']").click()

    for(let i = 0; i<30; i++){
        //AÑADIR TRANSACCIÓN 30 veces
    const boton = page.getByRole('button', { name: 'Añadir transacción' });
    await boton.waitFor({ state: 'attached' });
    await expect(boton).toBeEnabled();
    await page.waitForTimeout(1000);
    await boton.click();
    await page.locator('#date').fill('2026-04-28')
    await page.locator('#amount').fill(faker.number.int({min: 100, max:2000}).toString())
    await page.locator('#description').fill(faker.person.firstName())
    await page.locator("//button[contains(text(),'Guardar')]").click()
    }

    await page.pause()

})