import { expect } from "@playwright/test";
import { Subscription } from "../../pages/subscription";
import { stepFn } from "../decorators";

const redirectToPaymentPage = stepFn(
  "Redirect to payment page",
  async (page) => {
    await page.waitForNavigation({
      url: /wpf\.emerchantpay\.net/,
    });
    await page.waitForLoadState("domcontentloaded");
    await expect(page).toHaveURL(/wpf\.emerchantpay\.net/);
  }
);

const payForPlan = stepFn(
  "Fill card information and pay",
  async (subscription: Subscription, cardNumber: string) => {
    await subscription.fillCardHolderName("test");
    await subscription.fillCardNumberInput(cardNumber);
    await subscription.fillMonthAndYearInput("1230");
    await subscription.fillCvcInput("111");
    await subscription.selectCountry();
    await subscription.agreeWithTerms();
    await subscription.payForThePlan();
  }
);

export { redirectToPaymentPage, payForPlan };
