import {test} from "@playwright/test"
import loginloc from "../POM1/loginloc"
import netbank from "../POM1/netbank"
import searchloc from "../POM1/searchloc"
import addaddress from "../POM1/addaddress"
import logininfo from "../DDT/logininfo.json"
test("buy the product by net banking",async({page})=>
{
    let loginlocobj=new loginloc(page)
    let netbakobj=new netbank(page)
    let searchlocobj=new searchloc(page)
    let addAddressobj=new addaddress(page)

    for(let data of logininfo)
    {
        let url=data.url
        let email=data.email
        let password=data.password
        let searchitem=data.searchoption
        let netpass=data.netpass


        await page.goto(url)
        await loginlocobj.loginbtn.click()
        await loginlocobj.emailtf.fill(email)
        await loginlocobj.passwordtf.fill(password)
        await loginlocobj.loginbtntologin.click()
        await searchlocobj.searchtf.fill(searchitem)
        await searchlocobj.searchtabbtn.click()
        await searchlocobj.selectshirt2.click()
        await searchlocobj.buynowbtn.click()
        await searchlocobj.selectadd.click()
        await addAddressobj.addressproceed.click()
        await netbakobj.netradio.click()
        await addAddressobj.finalproceed.click()
        await netbakobj.selectbankradio.click()
        await netbakobj.submitbtn.click()
        await netbakobj.netuseridtf.fill(email)
        await netbakobj.netpasswordtf.fill(netpass)
        await netbakobj.netsubmitbtn.click()


    }
})