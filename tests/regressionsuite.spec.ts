import{test} from '@playwright/test'
import { general } from '../lib/general'
  test.describe('regression suite',()=>{
    test ('@TC001-login & logout', async({page})=>{
    const obj = new general(page);
    await obj.openApplication();
    await obj.waitstatement()
    await obj.login()
    await obj.waitstatement()
    await obj.logout()
})
  test('@TC002_login_logout', async({page})=>{
    let objt = new general(page)
    await objt.openApplication()
    await objt.waitstatement()
    await objt.login()
    await objt.waitstatement()
    await objt.addnewemp()
    await objt.logout()
})
})