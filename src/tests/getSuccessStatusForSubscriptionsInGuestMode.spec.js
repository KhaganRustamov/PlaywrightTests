import { qase } from "playwright-qase-reporter";
import { test } from "../utils/fixtures";
import { BASE_URL, SUBSCRIPTION } from "../utils/constants";
import { closeCookies } from "../utils/helpers/cookies";
import {
  checkIfSignedIn,
  startAuth,
  continueWithEmail,
  authWithEmail,
} from "../utils/helpers/auth";
import {
  successToGetAllInPlan,
  successToGetCuriousPlan,
  successToGetCommittedPlan,
} from "../utils/helpers/successToGetPlans";
import { isVisible } from "../utils/helpers/assertions";

test.describe("get success status for subscriptions", () => {
  test.beforeEach(async ({ subscription, discover }) => {
    // Go to main page
    await discover.goto(BASE_URL);

    // Confirm age before access to discover page
    await discover.confirmAge();

    // Close cookies
    await closeCookies(discover.page);

    // Go to subscription page
    await subscription.goto(`${BASE_URL}${SUBSCRIPTION}`);

    // Check that popup appears
    await subscription.getCuriousPlan();

    // Auth with email
    await startAuth(subscription.page, "popup");
    await continueWithEmail(subscription.page);
    await authWithEmail(subscription.page);

    // Check authorization completion
    await checkIfSignedIn(subscription.page);

    // Go to subscription page
    await subscription.goto(`${BASE_URL}${SUBSCRIPTION}`);
  });

  test(
    qase([128, 127, 167], "get success status after receiving curious plan"),
    async ({ subscription }) => {
      // Check curious plan
      if (!(await isVisible(subscription.locators.curiousBtn))) {
        await subscription.downgradeToChatterPlan();
        await subscription.confirmToDowngrade();

        // Check that chatter plan is active
        await subscription.waitForActivePlan(
          subscription.locators.activeChatterPlan,
          subscription.locators.activeChatterPlanInHeader,
          "chatter"
        );
      }
      // Try to get curious plan (expected result: success)
      await successToGetCuriousPlan(subscription);
    }
  );

  test(
    qase([128, 167], "get success status after receiving committed plan"),
    async ({ subscription }) => {
      // Check committed plan
      if (!(await isVisible(subscription.locators.committedBtn))) {
        await subscription.downgradeToChatterPlan();
        await subscription.confirmToDowngrade();

        // Check that chatter plan is active
        await subscription.waitForActivePlan(
          subscription.locators.activeChatterPlan,
          subscription.locators.activeChatterPlanInHeader,
          "chatter"
        );
      }
      // Try to get committed plan (expected result: success)
      await successToGetCommittedPlan(subscription);
    }
  );

  test(
    qase([128, 167], "get success status after receiving all in plan"),
    async ({ subscription }) => {
      // Check all in plan
      if (!(await isVisible(subscription.locators.allInBtn))) {
        await subscription.downgradeToChatterPlan();
        await subscription.confirmToDowngrade();

        // Check that chatter plan is active
        await subscription.waitForActivePlan(
          subscription.locators.activeChatterPlan,
          subscription.locators.activeChatterPlanInHeader,
          "chatter"
        );
      }
      // Try to get all in plan (expected result: success)
      await successToGetAllInPlan(subscription);
    }
  );
});
