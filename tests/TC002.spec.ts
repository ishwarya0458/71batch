import{test} from '@playwright/test'
import { global } from '../lib/global'
import { general } from '../lib/general'
test('TC002_login_logout', async({page})=>{
    let objt = new general(page)
    await objt.openApplication()
    await objt.waitstatement()
    await objt.login()
    await objt.waitstatement()
    await objt.addnewemp()
    await objt.logout()
})