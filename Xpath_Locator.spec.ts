import{test,expect,Locator} from '@playwright/test';
test("Learning xpath Locators",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //Xpath locators:
    //Absolute Xpath:for logo
    const Absolutelogo:Locator=page.locator("//html/body/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(Absolutelogo).toBeVisible();

    //Relative Xpath:for logo
    const Relativelogo:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(Relativelogo).toBeVisible();

    //Contains():
    const products:Locator=page.locator("//h2/a[contains(@href,'computer')]");//4
    
    const productsCount:number=await products.count();
    console.log("Total products are:"+productsCount);//4
    expect(productsCount).toBeGreaterThan(0);
    
    //text context();
    //console.log("products are"+await products.textContent());//strict mode voilation

    console.log("first product name",await products.first().textContent());
    console.log("last product name",await products.last().textContent());
    console.log("nth product name",await products.nth(2).textContent());//index starts from 0

    //All text context();
    const productTitles:String[]=await products.allTextContents();
    console.log("All products are:",productTitles);//all matched products with computer into an array
    console.log("The products that contains computers are:")

    for(let pt of productTitles)
    {
        console.log(pt);
    }

    //Starts with()
    const buildingProducts=page.locator("//h2/a[starts-with(@href,'/build')]");
    await buildingProducts.count();
    expect(await buildingProducts.count()).toBeGreaterThan(0);
    
    //text()/./normalize-space()
    const regLink:Locator=page.locator("//a[text()='Register']");
    await expect(regLink).toBeVisible();

    //last():
   const lastitem:Locator=page.locator("//div[@class='column follow-us']//li[last()]");
   await expect(lastitem).toBeVisible();
   console.log('last item name is:', await lastitem.textContent());

   //position()
   const positionitem:Locator=page.locator("//div[@class='column follow-us']//li[position()=1]");
   await expect(positionitem).toBeVisible();
   console.log("position of the item:", await positionitem.textContent());
  
  

});