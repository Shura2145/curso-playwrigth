import {test, expect} from '@playwright/test'

test('Realizar Registro', async({page}) =>{
    await page.goto('http://127.0.0.1:5500/register.html');
    const name = 'Algo'
    const lastName = 'Pruebas'
    const edad = '22'
    const email = 'arq.pruebas@yahoo.com'
    const country = 'Colombia'
    const sex = 'M'

    await page.locator('input#name').fill(name);
    await page.locator('input#last-name').fill(lastName);
    await page.locator('input#age').fill(edad);
    await page.locator('select#country').selectOption(country);
    await page.locator(`input[value=${sex}]`).click()
    await page.locator("//input[@id='email']").fill(email);
    await page.locator('input#monday').click();
    await page.locator('input#friday').click();
    await page.locator('input#picture').setInputFiles('images/Hades Wallpaper.jpg');

    /*await testInfo.attach('Registro1', {
        body:await page.screenshot(),
        contentType:'image/page'
    });*/

    //await page.screenshot({path:'screenshots/registro.png', fullPage:true})

    //Validamos  por medio de una promesa para comprobar que al hacer click en guardar 
    // se abra una nueva página con los datos capturados en el formulario
    const[sumaryPage] =  await Promise.all(
        [
            page.waitForEvent('popup'),
            page.locator('button#save-btn').click()
        ]
    ) 
    
    await sumaryPage.waitForLoadState();
    await expect(sumaryPage).toHaveTitle('Summary') // Valida si el titulo de la nueva ventana es Summary
    /*
    Creamos variables para realizar las aserciones
     */

    const currentName = await sumaryPage.locator("//p[contains(text(), 'Algo')]").textContent()
    const currentLastName = await sumaryPage.locator("//p[contains(text(), 'Pruebas')]").textContent()
    const currentAge = await sumaryPage.locator("//p[contains(text(), '22')]").textContent()
    const currentCountry = await sumaryPage.locator("//p[contains(text(), 'Colombia')]").textContent()
    const currentSex = await sumaryPage.locator("//p[contains(text(), 'M')]").textContent()
    const currentEmail = await sumaryPage.locator("//p[contains(text(), 'arq.pruebas@yahoo.com')]").textContent()
    const currentDays = await sumaryPage.locator("//p[contains(text(), 'Lunes, Viernes')]").textContent()

    // REALIZAMOS LAS ASERCIONES CORRESPONDIENTES
    expect(currentName).toContain(name)
    expect(currentLastName).toContain(lastName)
    expect(currentAge).toContain(edad)
    expect(currentCountry).toContain(country)
    expect(currentSex).toContain(sex)
    expect(currentEmail).toContain(email)
    expect(currentDays).toContain('Lunes, Viernes')
    //await sumaryPage.screenshot({path:'screenshots/registro2.png', fullPage:true})

    /*await testInfo.attach('Registro1', {
        body:await sumaryPage.screenshot(),
        contentType:'image/page'
    });*/
    //await page.pause();

})