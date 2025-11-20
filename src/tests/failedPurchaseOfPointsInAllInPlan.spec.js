import { qase } from "playwright-qase-reporter";
import { test } from "../utils/fixtures";
import { BASE_URL, SUBSCRIPTION } from "../utils/constants";
import { successToGetAllInPlan } from "../utils/helpers/successToGetPlans";
import {
  redirectToPaymentPage,
  payForPlan,
} from "../utils/helpers/emerchantPay";
import { expectVisible, isVisible } from "../utils/helpers/assertions";
import {
  checkIfSignedIn,
  startAuth,
  continueWithEmail,
  authWithEmail,
} from "../utils/helpers/auth";
import { closeCookies } from "../utils/helpers/cookies";

test.describe("check failed purchase of g-points in all in plan", () => {
  let before;

  test.beforeEach(async ({ subscription, discover }) => {
    // Go to main page
    await discover.goto(BASE_URL);

    // Confirm age before access to discover page
    await discover.confirmAge();

    // Close cookies
    await closeCookies(discover.page);

    // Auth with email
    await startAuth(discover.page, "header");
    await continueWithEmail(discover.page);
    await authWithEmail(discover.page);

    // Check authorization completion
    await checkIfSignedIn(discover.page);

    // Get all in plan
    if (!(await isVisible(discover.locators.activeAllInPlan))) {
      await subscription.goto(`${BASE_URL}${SUBSCRIPTION}`);
      await successToGetAllInPlan(subscription);
      await discover.goto(BASE_URL);
    }

    // Init g-point balance before to purchase of g-points
    before = await subscription.checkGPointBalance();

    // Check points popup
    await subscription.checkPointsPopup();
  });

  test(
    qase([254, 269], "check failed purchase of 100 g-points in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("9.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4111111111111111");

      // Check failed purchase of 100 g-points
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Click try again button and check that it redirecting to payment page
      await subscription.tryAgain();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Go back in browser and check that failed popup is still appear
      await subscription.page.goBack();
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Close failed purchase popup
      await subscription.goBack();

      // Init g-point balance after failed purchase of 100 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has not changed
      await subscription.waitForActualGPointBalance(
        after - before,
        0,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269], "check failed purchase of 250 g-points in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("22.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4111111111111111");

      // Check failed purchase of 250 g-points
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Click try again button and check that it redirecting to payment page
      await subscription.tryAgain();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Go back in browser and check that failed popup is still appear
      await subscription.page.goBack();
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Close failed purchase popup
      await subscription.goBack();

      // Init g-point balance after failed purchase of 250 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has not changed
      await subscription.waitForActualGPointBalance(
        after - before,
        0,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269], "check failed purchase of 500 g-points in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("42.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4111111111111111");

      // Check failed purchase of 500 g-points
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Click try again button and check that it redirecting to payment page
      await subscription.tryAgain();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Go back in browser and check that failed popup is still appear
      await subscription.page.goBack();
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Close failed purchase popup
      await subscription.goBack();

      // Init g-point balance after failed purchase of 500 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has not changed
      await subscription.waitForActualGPointBalance(
        after - before,
        0,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269], "check failed purchase of 1000 g-points in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("79.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4111111111111111");

      // Check failed purchase of 1000 g-points
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Click try again button and check that it redirecting to payment page
      await subscription.tryAgain();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Go back in browser and check that failed popup is still appear
      await subscription.page.goBack();
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Close failed purchase popup
      await subscription.goBack();

      // Init g-point balance after failed purchase of 1000 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has not changed
      await subscription.waitForActualGPointBalance(
        after - before,
        0,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269], "check failed purchase of 2500 g-points in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("189.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4111111111111111");

      // Check failed purchase of 2500 g-points
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Click try again button and check that it redirecting to payment page
      await subscription.tryAgain();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Go back in browser and check that failed popup is still appear
      await subscription.page.goBack();
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Close failed purchase popup
      await subscription.goBack();

      // Init g-point balance after failed purchase of 2500 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has not changed
      await subscription.waitForActualGPointBalance(
        after - before,
        0,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269], "check failed purchase of 5000 g-points in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("349.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4111111111111111");

      // Check failed purchase of 5000 g-points
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Click try again button and check that it redirecting to payment page
      await subscription.tryAgain();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Go back in browser and check that failed popup is still appear
      await subscription.page.goBack();
      await expectVisible(
        subscription.locators.failedPayment,
        "Payment failedOne more try"
      );

      // Close failed purchase popup
      await subscription.goBack();

      // Init g-point balance after failed purchase of 5000 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has not changed
      await subscription.waitForActualGPointBalance(
        after - before,
        0,
        before,
        after
      );
    }
  );
});
