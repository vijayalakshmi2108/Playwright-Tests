import {test, expect, Locator} from "@playwright/test"
test("Learning Builtin Locators",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    //1.getting the image  of DWS--->BY using GET BY ALT TEXT()
    //page.getByAltText("Tricentis Demo Web Shop").isVisible();
    const logo:Locator=page.getByAltText("Tricentis Demo Web Shop");
    await expect(logo). toBeVisible();

    //2.Get BY TEXT()
    //await expect(page.getBYText("Featured products")).toBeVisible();FULL STRING
    //await expect(page.getBYText("Featured")).toBeVisible();SUB STRING
    //await expect(page.getBYText("/Featured\s+Products\s+i")).toBeVisible();// REGULAR EXPRESSION
    const text:Locator=page.getByText("Featured products");
    await expect(text).toBeVisible();

    //3.GET BY ROLE()
    await page.getByRole("link",{name:"Register"}).click();
    await expect(page.getByRole("heading",{name:"Register"})).toBeVisible();

    //4.GET BY LABEL()
     await page.getByLabel("FirstName").fill("vijaya");
     await page.getByLabel("LastName").fill("lakshmi");
     await page.getByLabel("Email").fill("vijayalakshmieevuri@gmail.com");

    //5.GET BY PLACEHOLDER()
    await page.getByPlaceholder("Search store").fill("jewelry");
    await page.getByRole("button",{name:"Search"}).click();

    //6.GET BY TITLE()
    await expect(page.getByTitle("Show details for Diamond Promise Ring")).toBeVisible();

    //7.GET BY TESTID(data-testid)
    await expect(page.getByTestId("color-selector")).toBeVisible();
    

    

});
