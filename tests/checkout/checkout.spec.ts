import test, { expect, Locator, Page } from "@playwright/test";
import { CheckOut } from "../../pageobjects/Carrito-compras/CheckOut";
import {fa, faker} from '@faker-js/faker'

test('Hacer CheckOut', async({page})=>{
    //Visitar Página de Inicio
    await page.goto('http://127.0.0.1:5500/checkout.html');

    // Capturar Información Personal
    let nombre = new CheckOut(page);
    let correoElec = new CheckOut(page);
    let direct = new CheckOut(page);
    // Datos de Prueba
    let nombrePerson = faker.person.fullName();
    let direccionComp = faker.location.cardinalDirection();
    let emailCompleto = faker.internet.email();
    await nombre.insertName(nombrePerson)
    await direct.insertAddres(direccionComp)
    await correoElec.insertEmail(emailCompleto)
    

    //Desplegar información de pago
    let desplegar = new CheckOut(page)
    await desplegar.deployWindows()

    // Ingresar datos Bancarios
    let tarjetaCredito = new CheckOut(page);
    let fechaExpiracion = new CheckOut(page);
    let codigoSeguridad = new CheckOut(page);
    await tarjetaCredito.insertCreditCard(faker.finance.creditCardNumber())
    await fechaExpiracion.fechaExpiracion('01/2027')
    let ccvNum = faker.finance.creditCardCVV()
    await codigoSeguridad.codigoCvv(ccvNum)
    let pagar = new CheckOut(page)
    await pagar.clickPayButton()
    
    // Validar titulo de la página
    expect(page).toHaveTitle('Order Summary')
    // Validacion de acerciones
    let nombActual = await page.locator("//h4[contains(.,'Información personal')]/parent::div//p[contains(.,'Nombre')]").textContent();
    let emailActual = await page.locator("//h4[contains(.,'Información personal')]/parent::div//p[contains(.,'Correo electrónico')]").textContent();
    let dirActual = await page.locator("//h4[contains(.,'Información personal')]/parent::div//p[contains(.,'Dirección de entrega')]").textContent();
    
   expect(nombActual).toContain(nombrePerson);
   expect(emailActual).toContain(emailCompleto);
   expect(dirActual).toContain(direccionComp);

    //await page.pause();

})
