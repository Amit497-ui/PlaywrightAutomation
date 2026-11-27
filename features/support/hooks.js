const { Before, After, Status, AfterStep, BeforeStep } = require('@cucumber/cucumber')
const  playwright  = require('@playwright/test');
const { POManager } = require('../../e2e/pageobjects/POManager');


Before(async function () {
  
    const browser = await playwright.firefox.launch({ headless:false});
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.pomanager = new POManager(this.page);
});



BeforeStep(function () {
  // This hook will be executed before all steps in a scenario with tag @foo
})

AfterStep( async function ({result}) {
  // This hook will be executed before all steps in a scenario with tag @foo

  if(result.status== Status.FAILED)
  {

    await this.page.screenshot({path: 'screenshot1.png'})
  }
})
After(function(){
    console.log("I am the last to execute");
});