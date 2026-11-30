import {Page,Locator} from "@playwright/test"
class addaddress{
    page:Page
    nametf:Locator
    housettf:Locator
    streettf:Locator
    landmarktf:Locator
    countrydrop:Locator
    statedrop:Locator
    citydrop:Locator
    pincodetf:Locator
    phonetf:Locator
    addbtn:Locator
    addaddrradio:Locator
    adnewaddop:Locator
    addressproceed:Locator
    finalproceed:Locator
    

    constructor(page:Page)
    {
        this.page=page
        this.nametf=page.locator('//*[@id="Name"]')
        this.housettf=page.locator('//*[@id="House/Office Info"]')
        this.streettf=page.locator('//*[@id="Street Info"]')
        this.landmarktf=page.locator('//*[@id="Landmark"]')
        this.countrydrop=page.locator('select[id="Country"]')
        this.statedrop=page.locator('select[id="State"]')
        this.citydrop=page.locator('select[id="City"]')
        this.pincodetf=page.locator('input[id="Pincode"]')
        this.phonetf=page.locator('input[id="Phone Number"]')
        this.addbtn=page.locator('button[id="addAddress"]')
        this.addaddrradio=page.locator('//*[@id="193513"]')
        this.adnewaddop=page.locator('//*[@id="root"]/div[4]/div[1]/a/button/span')
        this.addressproceed=page.locator('//*[@id="root"]/div[4]/div[3]/button')
        this.finalproceed=page.locator('//*[@id="root"]/section[2]/article/div/form/div[3]/button')
    }
}

export default addaddress