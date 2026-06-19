import {Locator, Page } from "@playwright/test";

export class Carrito{
        //Definir Atributos
        private readonly addCard1: Locator
        private readonly addCard2: Locator
        private readonly addCard3: Locator
        private readonly viewCar:Locator
        private readonly checkOutButton:Locator
        
    
        // CREAR CONSTRUCTOR
        constructor(page:Page) {
            this.addCard1 = page.locator("//h5[contains(text(), 'Producto 1')]/ancestor::div[contains(@class, 'card-body')]//button")
            this.addCard2 = page.locator("//h5[contains(text(), 'Producto 2')]/ancestor::div[contains(@class, 'card-body')]//button")
            this.addCard3 = page.locator("//h5[contains(text(), 'Producto 3')]/ancestor::div[contains(@class, 'card-body')]//button")
            this.viewCar = page.locator("button#view-cart-btn")
            this.checkOutButton = page.locator("button#checkout-btn")
        }

        
        //CREACION DE MÉTODOS
        async clickButtonAddCar1 (){
            //Realiza click en el boton Añadir al carrito Producto 1
            await this.addCard1.click();
        }
        async clickButtonAddCard2(){
            //Realiza click en el boton Añadir al carrito Producto 2
            await this.addCard2.click();
        }

        async clickButtonAddCart3(){
             //Realiza click en el boton Añadir al carrito Producto 3
           await this.addCard3.click();
        }

        async agregarVarios(cantidad:number, selector:Page){
            for(let i = 0; i<cantidad; i++){
                return selector
            }
        }

        async buttonViewCard(){
            //Hace click en el boton ver carrito
            this.viewCar.click()
        }

        async clickButtonCheckOut(){
            this.checkOutButton.click()
        }

}