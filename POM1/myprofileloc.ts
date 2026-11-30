import {Page,Locator} from "@playwright/test"
class myprofileloc{
    page:Page
    profilebtn:Locator
    wishlistbtn:Locator
    myordersbtn:Locator
    logoutbtn:Locator
    myprofilebtn:Locator
    myaddbtn:Locator
    mywalletbtn:Locator
    mylikes:Locator
    editprofbtn:Locator
    constructor(page:Page)
    {
        this.page=page
        this.profilebtn=page.locator('//*[@id="root"]/section[1]/article/div[3]/div[1]/button/span[1]/div')
        this.wishlistbtn=page.locator('//*[@id="account-menu"]/div[3]/ul/li[3]')
        this.myordersbtn=page.locator('//*[@id="account-menu"]/div[3]/ul/li[4]')
        this.logoutbtn=page.locator('//*[@id="account-menu"]/div[3]/ul/li[7]')
        this.myprofilebtn=page.locator('//*[@id="account-menu"]/div[3]/ul/li[1]')
        this.myaddbtn=page.locator('//*[@id="root"]/section[2]/div/div/div[3]/a[2]/div')
        this.mywalletbtn=page.locator('//*[@id="root"]/section[2]/div/div/div[3]/a[3]/div')
        this.mylikes=page.locator('//*[@id="root"]/section[2]/div/div/div[3]/a[4]/div')
        this.editprofbtn=page.locator('//*[@id="root"]/section[2]/div/section/section/div[1]/button')
    }
}
export default myprofileloc