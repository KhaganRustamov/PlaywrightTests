import { Subscription } from "../../pages/Subscription";
import { redirectToPaymentPage, payForPlan } from "./emerchantPay";
import { stepFn } from "../decorators";

const downgradeToCommittedPlan = stepFn(
  "Downgrade to 'Committed' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before downgrade to committed plan
    const before = await subscription.checkGPointBalance();

    // Check 'I want to see more' button
    await subscription.downgradeToCommittedPlan();
    await subscription.clickSeeMoreBtn();

    // Downgrade to committed plan
    await subscription.downgradeToCommittedPlan();
    await subscription.confirmToDowngrade();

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

    // Init g-point balance after downgrade to committed plan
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

const downgradeToCuriousPlan = stepFn(
  "Downgrade to 'Curious' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before downgrade to curious plan
    const before = await subscription.checkGPointBalance();

    // Check 'I want to see more' button
    await subscription.downgradeToCuriousPlan();
    await subscription.clickSeeMoreBtn();

    // Downgrade to curious plan
    await subscription.downgradeToCuriousPlan();
    await subscription.confirmToDowngrade();

    // Redirecting to payment page
    await redirectToPaymentPage(subscription.page);

    // Fill card information and pay
    await payForPlan(subscription, "4200000000000000");

    // Check that committed plan is active
    await subscription.confirmPlan(
      subscription.locators.curiousPlanText,
      "Your plan is now Curious"
    );
    await subscription.waitForActivePlan(
      subscription.locators.activeCuriousPlan,
      subscription.locators.activeCuriousPlanInHeader,
      "curious"
    );

    // Init g-point balance after downgrade to curious plan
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

const downgradeToChatterPlan = stepFn(
  "Downgrade to 'Chatter' plan",
  async (subscription: Subscription) => {
    // Init g-point balance before downgrade to chatter plan
    const before = await subscription.checkGPointBalance();

    // Check 'I want to see more' button
    await subscription.downgradeToChatterPlan();
    await subscription.clickSeeMoreBtn();

    // Downgrade to chatter plan
    await subscription.downgradeToChatterPlan();
    await subscription.confirmToDowngrade();

    // Check that chatter plan is active
    await subscription.waitForActivePlan(
      subscription.locators.activeChatterPlan,
      subscription.locators.activeChatterPlanInHeader,
      "chatter"
    );

    // Init g-point balance after downgrade to chatter plan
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

export {
  downgradeToCommittedPlan,
  downgradeToCuriousPlan,
  downgradeToChatterPlan,
};
