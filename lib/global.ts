import { Page } from "@playwright/test";
export class global{
    constructor( public page : Page ) {
        this.page =page
    }

    public url: string="https://ctcorphyd.com/SureshIT/login.php"
    public username : string= "sureshit"
    public password: string = "sureshit"
    public empfirstname : string="jira"
    public emplastname : string ="deepika"


    public textbox_username: string="//input[@name='txtUserName']"
    public textbox_password: string="//input[@name='txtPassword']"
    public button_login: string="//input[@value='Login']"
    public link_logout: string="Logout"
    public frame_empinfo : string = "//iframe[@id='rightMenu']"
    public button_add: string ="//input[@value='Add']"
    public textbox_firstname :string = "//input[@name='txtEmpFirstName']"
    public textbox_lastname: string = "//input[@name='txtEmpLastName']"
    public button_save: string = "//input[@class='savebutton']"
    
}