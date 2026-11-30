import {test} from "@playwright/test"
import loginin from "../DDT/logininfo.json"
import loginbtnpom from "../POM1/loginloc"
import create from "../POM1/createloc"

import add from "../POM1/addaddress"


test('Remove the product from add to cart list',async({page})=>
{
    let loginbtnobj= new loginbtnpom(page)
    let createobj=new create(page)
    for(let data of loginin)
    {
        let url=data.url
        let email=data.email
        let pwd=data.password
        let search=data.searchoption
        let fname=data.fname
        let lname=data.lname
        let phone1=data.cphone
        let cemail=data.cemail
        let cpass=data.pass1
        let confirmpass=data.cpass
        
        await page.goto(url)
        await loginbtnobj.loginbtn.click()
        await createobj.createbtn.click()
        await createobj.fnametf.fill(fname)
        await createobj.lnametf.fill(lname)
        await createobj.genradio.click()
        await createobj.phonetf.fill(phone1)
        await createobj.cemailtf.fill(cemail)
        await createobj.passtf.fill(cpass)
        await createobj.confirmpasstf.fill(confirmpass)
        await createobj.checkbox1.check()
    }
})