import {Page,Locator} from "@playwright/test"
class createloc{
    page:Page
    createbtn:Locator
    fnametf:Locator
    lnametf:Locator
    genradio:Locator
    phonetf:Locator
    cemailtf:Locator
    passtf:Locator
    confirmpasstf:Locator
    checkbox1:Locator
    constructor(page:Page)
    
    {
        this.page=page
        this.createbtn=page.locator('')
        this.fnametf=page.locator('//*[@id="First Name"]')
        this.lnametf=page.locator('//*[@id="Last Name"]')
        this.genradio=page.locator('//*[@id="Female"]')
        this.phonetf=page.locator('//*[@id="Phone Number"]')
        this.cemailtf=page.locator('//*[@id="Email Address"]')
        this.passtf=page.locator('//*[@id="Password"]')
        this.confirmpasstf=page.locator('//*[@id="root"]/section[2]/div/form/div[4]/div[2]/div')
        this.checkbox1=page.locator('//*[@id="Terms and Conditions"]')
    }
}
export default createloc