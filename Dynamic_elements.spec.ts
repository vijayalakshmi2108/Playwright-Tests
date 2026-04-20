import{test, expect, Locator } from "@playwright/test"
test("Handling Dynamic elements",async({page})=>{
    page.goto("https://testautomationpractice.blogspot.com/");

    //looping statement for 5 times
    for(let i=1; i<=5; i++)
    {
    //locate a start and stop dynamic button:
    
    let button:Locator=page.locator("//button[text( )='STOP' or text( )='START']");
    // page.locator("//button[@name='start']");
    // page.locator("//button[contains(@name,'stop')]");
    // page.locator("//button[starts-with(@name,'st')]");

    //click on the button
    await button.click();

    //timeout
    await page.waitForTimeout(2000);
    }

})


