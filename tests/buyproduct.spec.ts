import {test} from "@playwright/test"
import loginin from "../DDT/logininfo.json"
import loginbtnpom from "../POM1/loginloc"
import search from "../POM1/searchloc"
import add from "../POM1/addaddress"
import cod from "../POM1/cod"
test('buy the product by creating new address by cod',async({page})=>
{
  let loginbtnobj= new loginbtnpom(page)
  let searchobj=new search(page)
  let addobj=new add(page)
  let codobj=new cod(page)
  for(let data of loginin)
  {
    let url=data.url
    let email=data.email
    let pwd=data.password
    let search=data.searchoption
    let name=data.name
    let house=data.house
    let street=data.street
    let land=data.landmark
    let pincode=data.pincode
    let phone=data.phone
    

    await page.goto(url)
    await page.waitForTimeout(5000)
    await loginbtnobj.loginbtn.click()
    await loginbtnobj.emailtf.fill(email)
    await loginbtnobj.passtf.fill(pwd)
    await loginbtnobj.loginbtntologin.click()
    await searchobj.searchtf.fill(search)
    await searchobj.searchtabbtn.click()
    await searchobj.selectshirt1.click()
    await searchobj.addtocartbtn.click()
    await searchobj.seeaddtocartlist.click()
    await searchobj.cartlistbuynowbtn.click()
    await addobj.adnewaddop.click()
    await addobj.nametf.fill(name)
    await addobj.housettf.fill(house)
    await addobj.streettf.fill(street)
    await addobj.landmarktf.fill(land)
    await addobj.countrydrop.selectOption({index:1})
    await addobj.statedrop.selectOption({index:19})
    await addobj.citydrop.selectOption({index:19})
    await addobj.pincodetf.fill(pincode)
    await addobj.phonetf.fill(phone)
    await addobj.addbtn.click()
    await addobj.addaddrradio.click()
    await addobj.addressproceed.click()
    await codobj.cashondelivery.click()
    await codobj.finalproceed.click()
    

   }
  
  
})