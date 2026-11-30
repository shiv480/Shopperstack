import {test} from "@playwright/test"
import loginin from "../DDT/logininfo.json"
import loginloc from "../POM1/loginloc"
import searchloc from "../POM1/searchloc"
import addaddress from "../POM1/addaddress"
import cod from "../POM1/cod"
test("buy the product by cod by selecting one of the address",async({page})=>
{
    let loginlocobj= new loginloc(page)
    let searchobj=new searchloc(page)
    let addobj=new addaddress(page)
    let codobj=new cod(page)

    for(let data of loginin)
      {
        let url=data.url
        let email=data.email
        let pwd=data.password
        let search=data.searchoption
        


        await page.goto(url)
        await page.waitForTimeout(5000)
        await loginlocobj.loginbtn.click()
        await loginlocobj.emailtf.fill(email)
        await loginlocobj.passwordtf.fill(pwd)
        await loginlocobj.loginbtntologin.click()
        await searchobj.searchtf.fill(search)
        await searchobj.searchtabbtn.click()
        await searchobj.selectshirt1.click()
        await searchobj.addtocartbtn.click()
        await searchobj.seeaddtocartlist.click()
        await searchobj.cartlistbuynowbtn.click()
        await addobj.addaddrradio.click()
        await addobj.addressproceed.click()
        await codobj.cashondelivery.click()
        await addobj.finalproceed.click()

      }
})