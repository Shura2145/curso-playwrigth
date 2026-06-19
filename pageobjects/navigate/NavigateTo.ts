import {Page} from 'playwright/test'

export class NavigateTo{

    //Crear atributos 
    private  readonly page:Page
//CREACIÓN DE CONSTRUCTOR
constructor(page:Page){
    this.page = page
}

//CREACIÓN DE MÉTODOS
    async loginPage(){
      await this.page.goto('http://127.0.0.1:5500/login.html')
    }

}