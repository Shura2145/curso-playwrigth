import {test,expect} from '@playwright/test'
import {faker} from '@faker-js/faker'
import { Carrito } from '../../pageobjects/Carrito-compras/CarritoCompras';
import { CheckOut } from '../../pageobjects/Carrito-compras/CheckOut';
test('buying new products', async({page})=>{
    await page.goto('http://127.0.0.1:5500');
    let addProduct1 = new Carrito(page)
    let addProduct2 = new Carrito(page)
    let addProduct3 = new Carrito(page)
    let verCarrito = new Carrito(page)
    let check = new Carrito(page)
    let n = 3
    for(let i = 1; i<n; i++){
        await addProduct1.clickButtonAddCar1()
        await addProduct2.clickButtonAddCard2()
        await addProduct3.clickButtonAddCart3()
    }
    await verCarrito.buttonViewCard()
    await check.clickButtonCheckOut()

    
    /*const product1Quantity = await page.locator("//tbody[@id='cart-items']//td[contains(.,'Producto 1')]//ancestor::tr//td[3]").textContent()
    const product2Quantity = await page.locator("//tbody[@id='cart-items']//td[contains(.,'Producto 2')]//ancestor::tr//td[3]").textContent()
    const product3Quantity = await page.locator("//tbody[@id='cart-items']//td[contains(.,'Producto 3')]//ancestor::tr//td[3]").textContent()

    expect(product1Quantity).toEqual('6')
    expect(product2Quantity).toEqual('1')
    expect(product3Quantity).toEqual('1')*/

    let nombre = faker.person.firstName();
    let email = faker.internet.email();
    let direccion = faker.location.cardinalDirection();
    let creditCard = faker.finance.creditCardNumber();
    let numCVV = faker.finance.creditCardCVV();
    let fechaExp = '01/2028';

    let names = new CheckOut(page);
    let correoE = new CheckOut(page);
    let ubicacion = new CheckOut(page);
    let desplegarCont = new CheckOut(page);
    let tarjetaCred = new CheckOut(page);
    let expiracion = new CheckOut(page);
    let codCVV = new CheckOut(page);

    await names.insertName(nombre);
    await correoE.insertEmail(email);
    await ubicacion.insertAddres(direccion);
    await desplegarCont.deployWindows();
    await tarjetaCred.insertCreditCard(creditCard);
    await expiracion.fechaExpiracion(fechaExp);
    await codCVV.codigoCvv(numCVV);

    
    /*REALIZAR COMPRA SIN POPUP
    await page.locator('button#place-order-btn').click()
    //ESPERAR QUE LA PÁGINA CARGUE EL RESUMEN
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveTitle('Order Summary')

    const currentName1 = await page.locator("//h4[text() = 'Información personal']/following-sibling::p[1]").textContent()
    const emailActual = await page.locator("//h4[text() = 'Información personal']/following-sibling::p[2]").textContent()
    const direccionActual = await page.locator("//h4[text() = 'Información personal']/following-sibling::p[3]").textContent()
    const mensaje = await page.locator("//h4[contains(text(), '¡Tu compra fue exitosa!')]").textContent()

    expect(currentName1).toContain(nombre);
    expect(emailActual).toContain(email);
    expect(direccionActual).toContain(direccion);
    expect(mensaje).toEqual('¡Tu compra fue exitosa!')*/

    await page.pause()
})