import {Page,Locator} from "@playwright/test"
class removeaddloc{
    page:Page
    myaddbtn:Locator
    deleteaddbtn:Locator
    confirmyesbtn:Locator
    constructor(page:Page)
    {
        this.page=page
        this.myaddbtn=page.locator('//*[@id="root"]/section[2]/div/div/div[3]/a[2]/div')
        this.deleteaddbtn=page.locator('//*[@id="root"]/section[2]/div/section/div/div[2]/div[1]/div[2]/div/button')
        this.confirmyesbtn=page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiDialogActions-root.MuiDialogActions-spacing.css-j84qyi > button.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textError.MuiButton-sizeMedium.MuiButton-textSizeMedium.css-1ap6el4')
    }
}
export default removeaddloc