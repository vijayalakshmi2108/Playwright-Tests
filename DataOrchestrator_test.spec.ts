import{test,expect, Locator} from "@playwright/test"
test("Login to the application",async({page})=>{
    test.setTimeout(120000);
    await page.goto("https://mingle-ci-portal.mingle.inforos.dev.inforcloudsuite.com/DORDEVTEST_DEM/");
    await page.waitForLoadState('networkidle');
    await page.getByRole('textbox',{name:'Username'}).fill("eevuri.vijayalakshmi@infor.com",{timeout:60000});
    await page.getByRole('textbox',{name:'Password'}).fill("Vijaya@9391",{timeout:60000});
    await page.getByRole('button',{name:'Sign in'}).click({timeout:60000});
    await page.locator("ids-box[data-osp-did='Data Fabric']").click({timeout:60000});
    const frame = page.frameLocator('iframe[name*="datafabric"]');
    await frame.getByRole('button',{name:'Data Orchestrator'}).click({timeout:60000});
    await frame.getByText('Flows').click({timeout:60000});
    await frame.getByRole('button',{name:'Create new'}).click({timeout:60000});
    await frame.locator('div.idf-binder__tabs__item').click({timeout:60000});
    await frame.getByRole('textbox',{name:'name'}).first().fill('v_pw_test_009',{timeout:6000});
    //adding parameters - click Add button
    await frame.locator('[data-test-id="orchestrator-flow-details-add-new-parameter"]').click({timeout:60000});
    // wait for the Parameter Details panel to open
    await page.waitForTimeout(1000);

    //fill Name in the Parameter Details panel
    const paramNameField = frame.locator('[data-test-id="orchestrator-flow-parameter-value-edition-name"]');
    await paramNameField.click({timeout:60000});
    await paramNameField.fill('vijaya_test',{timeout:60000});

    //fill Default Value in the Parameter Details panel
    const paramDefaultValue = frame.locator('[data-test-id="orchestrator-parameters-type-specific-input-string"]');
    await paramDefaultValue.click({timeout:60000});
    await paramDefaultValue.fill('123',{timeout:60000});

    // click outside or press Tab to commit the value before saving
    await paramDefaultValue.press('Tab');
    await page.waitForTimeout(500);

    //save the flow
    await frame.locator('[data-test-id="orchestrator-flow-design-save"]').click({timeout:60000});

    // pause here to inspect the task toolbar and data-test-ids
    await page.pause();

    //click on the task bar
    await frame.locator('[data-test-id="orchestrator-drop-zone"]').click({timeout:60000});
    await frame.locator('[data-df-id="orchestrator-catalog-item_add Script"]').click({timeout:60000});

})
