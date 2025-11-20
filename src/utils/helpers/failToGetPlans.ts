import { redirectToPaymentPage, payForPlan } from "./emerchantPay";
import { expectVisible } from "./assertions";
import { stepFn } from "../decorators";
import { Subscription } from "../../pages/subscription";

const failedToGetCuriousPlan = stepFn(
  "Try to get 'Curious' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before failed to get curious plan
    const before = await subscription.checkGPointBalance();

    // Get curious plan
    await subscription.getCuriousPlan();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4111111111111111");

    // Check to fail curious plan
    await expectVisible(
      subscription.locators.failedCuriousPlan,
      "Not quite Curious yet Plan update failed"
    );

    // Click try again button and check that it redirecting to payment page
    await subscription.tryAgain();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Go back in browser and check that failed popup is still appear
    await subscription.page.goBack();
    await expectVisible(
      subscription.locators.failedCuriousPlan,
      "Not quite Curious yet Plan update failed"
    );

    // Click go back button in popup and check that chatter plan is still active
    await subscription.goBackToPlans();
    await subscription.waitForActivePlan(
      subscription.locators.activeChatterPlan,
      subscription.locators.activeChatterPlanInHeader,
      "chatter"
    );

    // Init g-point balance after failed to get curious plan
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

const failedToGetCommittedPlan = stepFn(
  "Try to get 'Committed' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before failed to get committed plan
    const before = await subscription.checkGPointBalance();

    // Get committed plan
    await subscription.getCommittedPlan();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4111111111111111");

    // Check to fail committed plan
    await expectVisible(
      subscription.locators.failedCommittedPlan,
      "Not quite Committed yet Plan update failed"
    );

    // Click try again button and check that it redirecting to payment page
    await subscription.tryAgain();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Go back in browser and check that failed popup is still appear
    await subscription.page.goBack();
    await expectVisible(
      subscription.locators.failedCommittedPlan,
      "Not quite Committed yet Plan update failed"
    );

    // Click go back button in popup and check that chatter plan is still active
    await subscription.goBackToPlans();
    await subscription.waitForActivePlan(
      subscription.locators.activeChatterPlan,
      subscription.locators.activeChatterPlanInHeader,
      "chatter"
    );

    // Init g-point balance after failed to get committed plan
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

const failedToGetAllInPlan = stepFn(
  "Try to get 'All In' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before failed to get all in plan
    const before = await subscription.checkGPointBalance();

    // Get committed plan
    await subscription.getAllInPlan();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4111111111111111");

    // Check to fail all in plan
    await expectVisible(
      subscription.locators.failedAllInPlan,
      "Not quite All in yet Plan update failed"
    );

    // Click try again button and check that it redirecting to payment page
    await subscription.tryAgain();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Go back in browser and check that failed popup is still appear
    await subscription.page.goBack();
    await expectVisible(
      subscription.locators.failedAllInPlan,
      "Not quite All in yet Plan update failed"
    );

    // Click go back button in popup and check that chatter plan is still active
    await subscription.goBackToPlans();
    await subscription.waitForActivePlan(
      subscription.locators.activeChatterPlan,
      subscription.locators.activeChatterPlanInHeader,
      "chatter"
    );

    // Init g-point balance after failed to get all in plan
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

module.exports = {
  failedToGetCuriousPlan,
  failedToGetCommittedPlan,
  failedToGetAllInPlan,
};
