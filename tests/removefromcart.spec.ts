import {test} from "@playwright/test"
import loginin from "../DDT/logininfo.json"
import loginbtnpom from "../POM1/loginloc"
import search from "../POM1/searchloc"
import add from "../POM/addaddress"


test('Remove the product from add to cart list',async({page})=>
{
    let loginbtnobj= new loginbtnpom(page)
    let searchobj=new search(page)

    for(let data of loginin)
    {
        let url=data.url
        let email=data.email
        let pwd=data.password
        let search=data.searchoption
        
        await page.goto(url)
        await page.waitForTimeout(5000)
        await loginbtnobj.loginbtn.click()
        await loginbtnobj.emailtf.fill(email)
        await loginbtnobj.passwordtf.fill(pwd)
        await loginbtnobj.loginbtntologin.click()
        await searchobj.seeaddtocartlist.click()
        await searchobj.cartremovebtn.click()
        await searchobj.yesbtn.click()
    }
})