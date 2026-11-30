import { Page,Locator } from "@playwright/test";

class searchloc{
    page:Page
    searchtf:Locator
    searchtabbtn:Locator
    selectshirt1:Locator
    selectshirt2:Locator
    addtocartbtn:Locator
    addedbtn:Locator
    seeaddtocartlist:Locator
    cartremovebtn:Locator
    buynowbtn:Locator
    cartlistbuynowbtn:Locator
    yesbtn:Locator
    selectadd:Locator

    constructor(page:Page) {
        this.page=page
        this.searchtf=page.locator('input[id="search"]')
        this.searchtabbtn=page.locator('//*[@id="searchBtn"]')
        this.selectshirt1=page.locator('//*[@id="root"]/div[4]/div/div/div/div[1]/div[1]/img')
        this.selectshirt2=page.locator('//*[@id="root"]/div[4]/div/div/div/div[2]/div[1]/img')
        this.addtocartbtn=page.locator('//*[@id="Add To Cart"]/span')
        this.addedbtn=page.locator('//*[@id="Add To Cart"]')
        this.seeaddtocartlist=page.locator('//*[@id="cartIcon"]')
        this.yesbtn=page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiDialogActions-root.MuiDialogActions-spacing.css-j84qyi > button.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textError.MuiButton-sizeMedium.MuiButton-textSizeMedium.css-1ap6el4')
        this.cartremovebtn=page.locator('//*[@id="root"]/section[2]/article/div[1]/div[1]/div/div[2]/div[3]/button')
        this.buynowbtn=page.locator('button[id="Buy Now"]')
        this.cartlistbuynowbtn=page.locator('//*[@id="buynow_fl"]/span')
        this.selectadd=page.locator('//*[@id="193513"]')
       
    }
}

export default searchloc