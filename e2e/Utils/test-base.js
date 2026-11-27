const  base  = require('@playwright/test');

  exports.custometest = base.test.extend(
    {
        testDataForOrder: {
            username: "rahulshetty@gmail.com",
            password: "Iamking@000",
            productName: "ZARA COAT 3"
        }


    }
)