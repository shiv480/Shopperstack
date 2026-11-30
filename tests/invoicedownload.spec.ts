import {test} from "@playwright/test"
import myprofloc from "../POM1/myprofileloc"
import loginloc from "../POM1/loginloc"
import logininfo from "../DDT/logininfo.json"
test('download invoice',async({page})=>
{
    let loginlocobj=new loginloc(page)
    let myproflocobj=new myprofloc(page)

    for(let data of logininfo)
    {
        let url=data.url
        let email=data.email
        let pwd=data.pwd

        await page.goto(url)
        await page.waitForTimeout(5000)
        await loginlocobj.loginbtn.click()
        await loginlocobj.emailtf.fill(email)
        await loginlocobj.passwordtf.fill(pwd)
        await loginlocobj.loginbtntologin.click()
        await myproflocobj.profilebtn.click()
        await myproflocobj.myordersbtn.click()
        
    }
})