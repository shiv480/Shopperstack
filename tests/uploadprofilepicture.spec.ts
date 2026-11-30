import {test} from "@playwright/test"
import loginin from "../DDT/logininfo.json"
import loginloc from "../POM1/loginloc"
import uploadprof from "../POM1/uploadprofileloc"
import removeaddloc from "../POM1/removeaddloc"
import myprofileloc from "../POM1/myprofileloc"

test('upload the profile picture',async({page})=>
{
    let loginlocobj=new loginloc(page)
    let uploadprofobj=new uploadprof(page)
    let removeaddobj=new removeaddloc(page)
    let myprofilelocobj=new myprofileloc(page)
    for(let data of loginin)
    {
        let url=data.url
        let email=data.email
        let pwd=data.password
    await page.goto(url)
    await loginlocobj.loginbtn.click()
    await loginlocobj.emailtf.fill(email)
    await loginlocobj.passtf.fill(pwd)
    await loginlocobj.loginbtntologin.click()
    await myprofilelocobj.profilebtn.click()
    await myprofilelocobj.myprofilebtn.click()
    await uploadprofobj.uploadbtn.click()
    await uploadprofobj.choosefile.setInputFiles("D:/qspi/shinchan.jpg")
    await uploadprofobj.photouploadbtn.click()        
    }
})


