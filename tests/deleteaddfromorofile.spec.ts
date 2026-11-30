import {test} from "@playwright/test"
import loginloc from "../POM1/loginloc"
import removeaddloc from "../POM1/removeaddloc"
import loginin from "../DDT/logininfo.json"

test('delete the address from the profile and handle the dialog',async({page})=>
{
    page.on("dialog",async(dialog)=>{
        if(dialog.type()==='alert')
        {
            await dialog.dismiss()
        }
        else if(dialog.type()==='confirm')
        {
            await dialog.accept()
        }
        else if(dialog.type()==='prompt')
        {
            await dialog.accept('shinchan')
        }
    })
    let loginlocobj=new loginloc(page)
    let removeaddlocobj=new removeaddloc(page)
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
            await removeaddlocobj.profilebtn.click()
            await removeaddlocobj.myprofilebtn.click()
            await removeaddlocobj.myaddbtn.click()
            await removeaddlocobj.deleteaddbtn.click()
            await removeaddlocobj.confirmyesbtn.click()
          }
    
})