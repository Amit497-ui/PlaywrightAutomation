const { test, expect } = require('@playwright/test');
const { custometest } = require('./Utils/test-base');
//const { LoginPage } = require('./pageobjects/LoginPage');
//const { LoginPage } = require('./pageobjects/LoginPage');
const { POManager } = require('./pageobjects/POManager');
const { DashboardPage } = require('./pageobjects/DashBoardPage');
const dataset = JSON.parse(JSON.stringify(require("./Utils/placeOrderTestData.json")));


for (const data of dataset) {
   //test.describe.configure({ mode: 'parellel' });
   test(`@Webst Client App login for ${data.productName}`, async ({ page }) => {
      //js file- Login js, DashboardPage
      const pomanager = new POManager(page);
      const products = page.locator(".card-body");
      const loginPage = pomanager.getLoginPage();
      await loginPage.goTo();
      await loginPage.validLogin(data.username, data.password);
      const dashBoardPage = pomanager.getDashBoardPage();
      await dashBoardPage.searchtProductAddCart(data.productName);
      await dashBoardPage.navigateToCart();

      const cartPage = pomanager.getCartPage();
      await cartPage.VerifyProductIsDisplayed(data.productName);
      await cartPage.Checkout();

      const ordersReviewPage = pomanager.getOrdersReviewPage();
      await ordersReviewPage.searchCountryAndSelect("ind", "India");
      const orderId = await ordersReviewPage.SubmitAndGetOrderId();
      console.log(orderId);
      await dashBoardPage.navigateToOrders();
      const ordersHistoryPage = pomanager.getOrdersHistoryPage();
      // await ordersHistoryPage.searchOrdersAndSelect(orderId);
      await ordersHistoryPage.searchOrderAndSelect(orderId);
      expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

   });
}
custometest(`@Webst Client App login `, async ({ page, testDataForOrder }) => {
   //js file- Login js, DashboardPage
   const pomanager = new POManager(page);
   const products = page.locator(".card-body");
   const loginPage = pomanager.getLoginPage();
   await loginPage.goTo();
   await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
   const dashBoardPage = pomanager.getDashBoardPage();
   await dashBoardPage.searchProductAddCart(testDataForOrder.productName);
   await dashBoardPage.navigateToCart();

   const cartPage = pomanager.getCartPage();
   await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
   await cartPage.Checkout();


})
