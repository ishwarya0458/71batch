import {test} from '@playwright/test'
import  {general} from "../lib/general"
test ('TC001-login & logout', async({page})=>{
    const obj = new general(page);
    await obj.openApplication();
    await obj.waitstatement()
    await obj.login()
    await obj.waitstatement()
    await obj.logout()
})