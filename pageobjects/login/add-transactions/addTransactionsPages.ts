import { Locator,Page } from "@playwright/test"

export class AddTransactionPage{

    private readonly insertDate:Locator
    private readonly transAmount:Locator
    private readonly transDescription:Locator
    private readonly saveButton: Locator
    private readonly page:Page

    private actualDateRow!: Locator
    private actualAmountRow!: Locator
    private actualDescriptionRow!: Locator

    /*const fechaActual = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]").textContent()
    const montoActual = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]']").textContent()
    const descripcionActual = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[3]']").textContent()*/



    constructor(page:Page){
        this.page = page
        this.insertDate = page.locator('#date')
        this.transAmount = page.locator('#amount')
        this.transDescription = page.locator('#description')
        this.saveButton = page.locator("//button[contains(text(),'Guardar')]")
    }


    /*await page.locator('#date').fill('2026-04-28')
    await page.locator('#amount').fill('1100')
    await page.locator('#description').fill('prueba')
    await page.locator("//button[contains(text(),'Guardar')]").click()*/

    async insertFecha(fecha:string){
        await this.insertDate.fill(fecha)
    }

    async capturarMonto(monto:string){
        await this.transAmount.fill(monto)
    }

    async describir(describir:string){
        await this.transDescription.fill(describir)
    }

    async clickSave(){
        await this.saveButton.click()
    }

    async getActualDate(row:string ){
        this.actualDateRow = this.page.locator(`//tbody[@id='transactions-list']//tr[${row}]//td[1]`)
        return this.actualDateRow.textContent()
    }

    async getActualAmount(row:string){
        this.actualAmountRow = this.page.locator(`//tbody[@id='transactions-list']//tr[${row}]//td[2]']`)
        return this.actualAmountRow.textContent()
    }

    async getActualDescriptio(row:string){
        this.actualDescriptionRow = this.page.locator(`//tbody[@id='transactions-list']//tr[${row}]//td[3]']`)
        return this.actualDescriptionRow.textContent()
    }

}