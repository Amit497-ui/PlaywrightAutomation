const { When, Then, Given } = require('@cucumber/cucumber')
//const { POManager } = require('./pageobjects/POManager');
const { POManager } = require('../../e2e/pageobjects/POManager');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

// Given('a login to Ecommerce application with vaild {string} and {string}', { timeout: 1000 * 1000 }, async function (username, password) {
//     // Write code here that turns the phrase above into concrete actions

//     const products = this.page.locator(".card-body");
//     const loginPage = this.pomanager.getLoginPage();
//     await loginPage.goTo();
//     await loginPage.validLogin(username, password);
// });
Given(
  'a login to Ecommerce application with valid {string} and {string}',
  async function (username, password) {

    console.log(username);
    console.log(password);
     const products = this.page.locator(".card-body");
    const loginPage = this.pomanager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);

    // login code
});

When('add product {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashBoardPage = this.pomanager.getDashBoardPage();
    await this.dashBoardPage.searchProductAddCart(productName);
    await this.dashBoardPage.navigateToCart();
});

Then('Verify the {string} is displayed in cart page', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartPage = this.pomanager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When('Enter the valid details and place the orders', async function () {
    // Write code here that turns the phrase above into concrete actions
    const ordersReviewPage = this.pomanager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify order is present in OrderHistory', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.dashBoardPage.navigateToOrders();
    const ordersHistoryPage = this.pomanager.getOrdersHistoryPage();
    // await ordersHistoryPage.searchOrdersAndSelect(orderId);
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});