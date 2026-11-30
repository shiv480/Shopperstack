import {Page,Locator} from "@playwright/test"
class uploadprofileloc{
    page:Page
    uploadbtn:Locator
    choosefile:Locator
    photouploadbtn:Locator
    constructor(page:Page)
    {
        this.page=page
        this.uploadbtn=page.locator('#root > section.profileBlock > div > div > div.MuiGrid-root.profile_dashboardHeader__W0rwS.css-4ps5fu > span > span > svg')
        this.choosefile=page.locator('body > div.MuiModal-root.css-8ndowl > div.MuiBox-root.css-18zuygp > form > div > input')
        this.photouploadbtn=page.locator('body > div.MuiModal-root.css-8ndowl > div.MuiBox-root.css-18zuygp > form > button')
    } 
}
export default uploadprofileloc