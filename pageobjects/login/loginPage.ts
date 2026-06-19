import{Locator, Page} from "@playwright/test"

export class LoginPage{

    private readonly usernameTextbox: Locator
    private readonly passTextbox:Locator
    private  readonly loginButton:Locator

    //CREAMOS CONSTRUCTOR
    constructor(page:Page){
        this.usernameTextbox = page.locator('input#username');
        this.passTextbox = page.locator('input#password');
        this.loginButton = page.locator("//button[@type= 'submit']");
    }
    
    //CREAMOS MÉTODOS

    async fillusername(usuario:string){
       await this.usernameTextbox.fill(usuario)
    }
    async fillpassword(password:string){
       await this.passTextbox.fill(password)
    }

    async clickbutton(){
       await this.loginButton.click()
    }
    
    async doLoging(userName: string, password:string){
        await this.usernameTextbox.fill(userName)
        await this.passTextbox.fill(password)
        await this.loginButton.click()
    }
}