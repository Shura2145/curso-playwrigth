import { Locator, Page } from "@playwright/test";

export class CheckOut{
        private readonly inputname:Locator
        private readonly email:Locator
        private readonly addres:Locator
        private readonly deployWindow :Locator
        private readonly creditCard:Locator
        private readonly dateExp:Locator
        private readonly cvvNumber : Locator
        private readonly payButton : Locator

    constructor(form:Page) {
        this.inputname = form.locator("//input[@id='name']")
        this.email = form.locator("//input[@id='email']")
        this.addres = form.locator("//input[@id='address']")
        this.deployWindow = form.locator("//a[contains(., 'Información de pago')]")
        this.creditCard = form.locator('input#card-number')
        this.dateExp = form.locator("//input[@id='card-expiry']")
        this.cvvNumber = form.locator('input#card-cvc')
        this.payButton = form.locator('button#place-order-btn')
    }
    //CREACION DE MÉTODOS
    async insertName(name:string){
       await this.inputname.fill(name)
    }
    async insertEmail(email:string){
        this.email.fill(email)
    }

    async insertAddres(direccion:string){
       await this.addres.fill(direccion)
    }

    async deployWindows(){
      await  this.deployWindow.click()
    }

    async insertCreditCard(number:string){
       await this.creditCard.fill(number)
    }

    async fechaExpiracion(fecha:string){
      await  this.dateExp.fill(fecha)
    }

    async codigoCvv(codigo:string){
      await  this.cvvNumber.fill(codigo)
    }

    async clickPayButton(){
      await  this.payButton.click()
    }

}