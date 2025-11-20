import { redirectToPaymentPage, payForPlan } from "./emerchantPay";
import { stepFn } from "../decorators";
import { Subscription } from "../../pages/subscription";

const successToGetCuriousPlan = stepFn(
  "Get 'Curious' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before success to get curious plan
    const before = await subscription.checkGPointBalance();

    // Get curious plan
    await subscription.getCuriousPlan();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4200000000000000");

    // Check that curious plan is active
    await subscription.confirmPlan(
      subscription.locators.curiousPlanText,
      "Your plan is now Curious"
    );
    await subscription.waitForActivePlan(
      subscription.locators.activeCuriousPlan,
      subscription.locators.activeCuriousPlanInHeader,
      "curious"
    );

    // Init g-point balance after success to get curious plan
    const after = await subscription.checkGPointBalance();

    // Check that the balance has increased by 150 g-points
    await subscription.waitForActualGPointBalance(
      after - before,
      150,
      before,
      after
    );
  }
);

const successToGetCommittedPlan = stepFn(
  "Get 'Committed' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before success to get committed plan
    const before = await subscription.checkGPointBalance();

    // Get committed plan
    await subscription.getCommittedPlan();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4200000000000000");

    // Check that committed plan is active
    await subscription.confirmPlan(
      subscription.locators.committedPlanText,
      "Your plan is now Committed"
    );
    await subscription.waitForActivePlan(
      subscription.locators.activeCommittedPlan,
      subscription.locators.activeCommittedPlanInHeader,
      "committed"
    );

    // Init g-point balance after success to get committed plan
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

const successToGetAllInPlan = stepFn(
  "Get 'All In' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before success to get all in plan
    const before = await subscription.checkGPointBalance();

    // Get all in plan
    await subscription.getAllInPlan();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4200000000000000");

    // Check that all in plan is active
    await subscription.confirmPlan(
      subscription.locators.allInPlanText,
      "Your plan is now All in"
    );
    await subscription.waitForActivePlan(
      subscription.locators.activeAllInPlan,
      subscription.locators.activeAllInPlanInHeader,
      "all in"
    );

    // Init g-point balance after success to get all in plan
    const after = await subscription.checkGPointBalance();

    // Check that the balance has increased by 1500 g-points
    await subscription.waitForActualGPointBalance(
      after - before,
      1500,
      before,
      after
    );
  }
);

export {
  successToGetCuriousPlan,
  successToGetCommittedPlan,
  successToGetAllInPlan,
};
