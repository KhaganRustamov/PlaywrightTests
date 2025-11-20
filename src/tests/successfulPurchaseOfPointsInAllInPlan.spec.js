import { qase } from "playwright-qase-reporter";
import { test } from "../utils/fixtures";
import { BASE_URL, SUBSCRIPTION } from "../utils/constants";
import { successToGetAllInPlan } from "../utils/helpers/successToGetPlans";
import {
  redirectToPaymentPage,
  payForPlan,
} from "../utils/helpers/emerchantPay";
import { isVisible } from "../utils/helpers/assertions";
import {
  checkIfSignedIn,
  startAuth,
  continueWithEmail,
  authWithEmail,
} from "../utils/helpers/auth";
import { closeCookies } from "../utils/helpers/cookies";

test.describe("check successful purchase of g-points in all in plan", () => {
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
    qase([254, 269, 273], "Purchase 100 G-Points for $9.99 in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("9.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Confirm purchased 100 g-points
      await subscription.confirmPurchasedPoints("100");

      // Init g-point balance after success purchase of 100 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has increased by 100 g-points
      await subscription.waitForActualGPointBalance(
        after - before,
        100,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269, 276], "Purchase 250 G-Points for $22.99 in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("22.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Confirm purchased 250 g-points
      await subscription.confirmPurchasedPoints("250");

      // Init g-point balance after success purchase of 250 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has increased by 250 g-points
      await subscription.waitForActualGPointBalance(
        after - before,
        250,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269, 277], "Purchase 500 G-Points for $42.99 in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("42.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Confirm purchased 100 g-points
      await subscription.confirmPurchasedPoints("500");

      // Init g-point balance after success purchase of 500 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has increased by 500 g-points
      await subscription.waitForActualGPointBalance(
        after - before,
        500,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269, 278], "Purchase 1000 G-Points for $79.99 in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("79.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Confirm purchased 100 g-points
      await subscription.confirmPurchasedPoints("1000");

      // Init g-point balance after success purchase of 1000 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has increased by 1000 g-points
      await subscription.waitForActualGPointBalance(
        after - before,
        1000,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269, 279], "Purchase 2500 G-Points for $189.99 in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("189.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Confirm purchased 2500 g-points
      await subscription.confirmPurchasedPoints("2500");

      // Init g-point balance after success purchase of 2500 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has increased by 2500 g-points
      await subscription.waitForActualGPointBalance(
        after - before,
        2500,
        before,
        after
      );
    }
  );

  test(
    qase([254, 269, 280], "Purchase 5000 G-Points for $349.99 in all in plan"),
    async ({ subscription }) => {
      // Add points
      await subscription.purchasePoints("349.99");

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Confirm purchased 100 g-points
      await subscription.confirmPurchasedPoints("5000");

      // Init g-point balance after success purchase of 5000 g-points
      const after = await subscription.checkGPointBalance();

      // Check that the balance has increased by 5000 g-points
      await subscription.waitForActualGPointBalance(
        after - before,
        5000,
        before,
        after
      );
    }
  );
});
