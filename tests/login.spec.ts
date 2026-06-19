import {test,expect} from '@playwright/test'
import {LoginPage} from '../pageobjects/login/loginPage';
import { AddTransactionPage } from '../pageobjects/login/add-transactions/addTransactionsPages';
import { NavigateTo } from '../pageobjects/navigate/NavigateTo';

test('Hacer Login', async({page})=>{
    await page.goto('http://127.0.0.1:5500/login.html')
    //const navigateTo = new NavigateTo(page);
    const loginPage = new LoginPage(page);
    /*await loginPage.fillusername('user');
    await loginPage.fillpassword('pass');
    await loginPage.clickbutton();*/
    await loginPage.doLoging('user','pass')
    
    //AÑADIR TRANSACCIÓN
    const addTransaction = new AddTransactionPage(page); 
    const boton = page.getByRole('button', { name: 'Añadir transacción' });
    await boton.waitFor({ state: 'attached' });
    await expect(boton).toBeEnabled();
    await page.waitForTimeout(1000);
    await boton.click();

    await addTransaction.insertFecha('2026-12-31');
    await addTransaction.capturarMonto('5000');
    await addTransaction.describir('las pruebas');
    await addTransaction.clickSave();

    
    //CREANDO ASERCIONES
    //Almacenamos  los valores de la tabla en la primera fila
    /*const fechaActual = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]").textContent()
    const montoActual = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]']").textContent()
    const descripcionActual = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[3]']").textContent()*/
    // Verificamos la aserción
    expect(await addTransaction.getActualDate('2')).toEqual(addTransaction.insertFecha)
    expect(await addTransaction.getActualAmount('1')).toEqual(addTransaction.capturarMonto)
    expect(await addTransaction.getActualDescriptio('')).toEqual(addTransaction.describir)
    await page.pause()
});