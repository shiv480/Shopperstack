import {Page,Locator} from "@playwright/test"
class loginloc{
   
    page:Page
    loginbtn:Locator
    emailtf:Locator
    passwordtf:Locator
    loginbtntologin:Locator
    createbtn:Locator
    fnametf:Locator
    lnametf:Locator
    genradio:Locator
    phonetf:Locator
    cemailtf:Locator
    passtf:Locator
    confirmpasstf:Locator
    checkbox1:Locator
    registerbtn:Locator

   constructor(page:Page)
   {
    this.page=page
    this.loginbtn=page.locator('button[id="loginBtn"]')
    this.createbtn=page.locator('//*[@id="Create Account"]/span[1]')
    this.fnametf=page.locator('input[id="First Name"]')
    this.lnametf=page.locator('//*[@id="Last Name"]')
    this.genradio=page.locator('//*[@id="Female"]')
    this.phonetf=page.locator('//*[@id="Phone Number"]')
    this.cemailtf=page.locator('//*[@id="Email Address"]')
    this.passtf=page.locator('//*[@id="Password"]')
    this.confirmpasstf=page.locator('//*[@id="Confirm Password"]')
    this.checkbox1=page.locator('//*[@id="Terms and Conditions"]')
    this.registerbtn=page.locator('//*[@id="btnDisabled"]')
    this.emailtf=page.locator('input[id="Email"]')
    this.passwordtf=page.locator('input[id="Password"]')
    this.loginbtntologin=page.locator('//*[@id="Login"]/span[1]')
   }
}
export default loginloc

