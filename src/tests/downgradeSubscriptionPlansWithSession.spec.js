import path from "path";
import { qase } from "playwright-qase-reporter";
import { chromium } from "playwright-extra";
import { test } from "../../../utils/fixtures";
import { BASE_URL, SUBSCRIPTION, AUTH } from "../../../utils/constants";
import {
  downgradeToCommittedPlan,
  downgradeToCuriousPlan,
  downgradeToChatterPlan,
} from "../../../utils/helpers/downgradeToPlans";
import {
  redirectToPaymentPage,
  payForPlan,
} from "../../../utils/helpers/emerchantPay";
import { isVisible } from "../../../utils/helpers/assertions";
import { Subscription } from "../../../pages/subscription";
import { Discover } from "../../../pages/Discover";
import { checkIfSignedIn } from "../../../utils/helpers/auth";

test.describe("downgrade subscription plans", () => {
  let context, subscription, discover;
  const userDataDir = path.join(__dirname, "../../../auth/user-data");

  test.beforeEach(async () => {
    context = await chromium.launchPersistentContext(userDataDir, {
      httpCredentials: AUTH,
    });

    const page = await context.newPage();
    subscription = new Subscription(page);
    discover = new Discover(page);

    // Go to main page
    await discover.goto(BASE_URL);

    // Check authorization completion
    await checkIfSignedIn(discover.page);

    // Go to subscription page
    await subscription.goto(`${BASE_URL}${SUBSCRIPTION}`);
  });

  test.afterEach(async () => {
    await context.close();
  });

  test(qase([134, 167], "downgrade to committed plan"), async () => {
    // Check committed plan
    if (!(await isVisible(subscription.locators.downgradeToCommittedPlanBtn))) {
      // Get all in plan
      await subscription.getAllInPlan();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Check that all in plan is active
      await subscription.confirmPlan(
        subscription.locators.allInPlanText,
        "Your plan is now All in text"
      );
      await subscription.waitForActivePlan(
        subscription.locators.activeAllInPlan,
        subscription.locators.activeAllInPlanInHeader,
        "all in"
      );
    }
    // Downgrade to committed plan
    await downgradeToCommittedPlan(subscription);
  });

  test(qase([134, 167], "downgrade to curious plan"), async () => {
    // Check curious plan
    if (!(await isVisible(subscription.locators.downgradeToCuriousPlanBtn))) {
      // Get all in plan
      await subscription.getAllInPlan();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Check that all in plan is active
      await subscription.confirmPlan(
        subscription.locators.allInPlanText,
        "Your plan is now All in text"
      );
      await subscription.waitForActivePlan(
        subscription.locators.activeAllInPlan,
        subscription.locators.activeAllInPlanInHeader,
        "all in"
      );
    }
    // Downgrade to curious plan
    await downgradeToCuriousPlan(subscription);
  });

  test(qase([130, 171], "downgrade to chatter plan"), async () => {
    // Check chatter plan
    if (!(await isVisible(subscription.locators.downgradeToChatterPlanBtn))) {
      // Get all in plan
      await subscription.getAllInPlan();

      // Redirecting to payment page
      await redirectToPaymentPage(subscription.page);

      // Fill card information and pay
      await payForPlan(subscription, "4200000000000000");

      // Check that all in plan is active
      await subscription.confirmPlan(
        subscription.locators.allInPlanText,
        "Your plan is now All in text"
      );
      await subscription.waitForActivePlan(
        subscription.locators.activeAllInPlan,
        subscription.locators.activeAllInPlanInHeader,
        "all in"
      );
    }
    // Downgrade to chatter plan
    await downgradeToChatterPlan(subscription);
  });
});
