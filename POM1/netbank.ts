import {Page,Locator, FrameLocator} from "@playwright/test"
class netbank{
    page:Page
    netradio:Locator
    netbankingiframe:FrameLocator
    selectbankradio:Locator
    submitbtn:Locator
    netbanksubbtn:Locator
    netuseridtf:Locator
    netpasswordtf:Locator
    netsubmitbtn:Locator
    netbankingloginiframe:FrameLocator

    addcard:Locator

    constructor(page:Page)
    {
        this.page=page
        this.addcard=page.locator('//*[@id="root"]/section[2]/article/div/form/div[2]/button')
        this.netradio=page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[1]/span[1]/input')
        this.netbankingiframe=page.frameLocator('//*[@id="root"]/section[2]/div[3]/iframe')
        this.selectbankradio=this.netbankingiframe.locator('//*[@id="root"]/div[2]/form/div[1]/div/label[1]/span[1]/input')
        this.submitbtn=this.netbankingiframe.locator('//*[@id="root"]/div[2]/form/div[2]/button')
        this.netbanksubbtn=this.netbankingiframe.locator('//*[@id="Submit"]')
        this.netbankingloginiframe=this.netbankingiframe.frameLocator('//*[@id="root"]/div[2]/div/iframe')
        this.netuseridtf=this.netbankingloginiframe.locator('//*[@id="User ID"]')
        this.netpasswordtf=this.netbankingloginiframe.locator('//*[@id="Password"]')
        this.netsubmitbtn=this.netbankingloginiframe.locator('button[id="Submit"]')
    }
}

export default netbank