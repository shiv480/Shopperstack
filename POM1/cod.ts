import {Page,Locator} from "@playwright/test"
class cod{
    page:Page
    cashondelivery:Locator
    finalproceed:Locator
    selectadd:Locator
    addressproceed:Locator
    netradio:Locator
    selectbankradio:Locator
    submitbtn:Locator
    netbanksubbtn:Locator
    addcard:Locator

    constructor(page:Page)
    {
        this.page=page
        this.cashondelivery=page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[2]/span[1]/input')
        this.finalproceed=page.locator('//*[@id="root"]/section[2]/article/div/form/div[3]/button')
        this.addcard=page.locator('//*[@id="root"]/section[2]/article/div/form/div[2]/button')
        this.selectadd=page.locator('//*[@id="193477"]')
        this.addressproceed=page.locator('//*[@id="root"]/div[4]/div[3]/button')
        this.netradio=page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[1]/span[1]/input')
        this.selectbankradio=page.locator('//*[@id="root"]/div[2]/form/div[1]/div/label[1]/span[1]/input')
        this.submitbtn=page.locator('//*[@id="root"]/div[2]/form/div[2]/button')
        this.netbanksubbtn=page.locator('//*[@id="Submit"]')
    }
}

export default cod