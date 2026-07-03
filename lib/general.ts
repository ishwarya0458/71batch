import { global } from "./global";
export class general extends global{
    async openApplication() {
        await this.page.goto(this.url)
        console.log("application opened")
    }
    async login(){
        await this.page.locator(this.textbox_username).fill(this.username)
        await this.page.locator(this.textbox_password).fill(this.password)
        await this.page.locator(this.button_login).click()
        console.log("login completed")
        await this.page.waitForTimeout(3000)
    }
    // async logout(){
    //     await this.page.getByText(this.link_logout).click()
    //     console.log("logout completed")
    // }
    async waitstatement(){
        await this.page.waitForTimeout(3000)
    }
    async addnewemp(){
        const frame =this.page.frameLocator(this.frame_empinfo)
        await frame.locator(this.button_add).click()
        await frame.locator(this.textbox_firstname).fill(this.empfirstname)
        await frame.locator(this.textbox_lastname).fill(this.emplastname)
        await frame.locator(this.button_save).click()
        console.log("emp added successfully")
    }
    async logout(){
        await this.page.getByText(this.link_logout).click()
        console.log("logout completed")
    }
}