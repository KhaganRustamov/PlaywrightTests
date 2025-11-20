import { Locator, Page } from "@playwright/test";
import { subscriptionLocators } from "./locators/subscription-locators";
import {
  expectVisible,
  expectHidden,
  isVisible,
} from "../utils/helpers/assertions";
import { step } from "../utils/decorators";

export class Subscription {
  public locators: ReturnType<typeof subscriptionLocators>;

  constructor(public page: Page) {
    this.locators = subscriptionLocators(page);
  }

  // Go to subscription page
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  // Get subscription plan methods
  @step("Click 'Get Closer' button")
  async getCuriousPlan(): Promise<void> {
    await expectVisible(this.locators.curiousBtn, "'Get Closer' button");
    await this.locators.curiousBtn.click();
  }

  @step("Click 'Go Deeper' button")
  async getCommittedPlan(): Promise<void> {
    await expectVisible(this.locators.committedBtn, "'Go Deeper' button");
    await this.locators.committedBtn.click();
  }

  @step("Click 'All In' button")
  async getAllInPlan(): Promise<void> {
    await expectVisible(this.locators.allInBtn, "'All In' button");
    await this.locators.allInBtn.click();
  }

  @step("Confirm active paid plan")
  async confirmPlan(
    activePlan: Locator,
    activePlanName: string
  ): Promise<void> {
    await expectVisible(activePlan, activePlanName);
    await expectVisible(
      this.locators.confirmBtn,
      "'Let's make it real' button"
    );
    await this.locators.confirmBtn.click();
  }

  // Downgrade to plan methods
  @step("Click 'Downgrade' button for 'Chatter' plan")
  async downgradeToChatterPlan(): Promise<void> {
    await expectVisible(
      this.locators.downgradedChatterPlan,
      "Downgraded chatter plan"
    );
    await expectVisible(
      this.locators.downgradeToChatterPlanBtn,
      "Downgrade to chatter plan button"
    );
    await this.locators.downgradeToChatterPlanBtn.click();
  }

  @step("Click 'Downgrade' button for 'Curious' plan")
  async downgradeToCuriousPlan(): Promise<void> {
    await expectVisible(
      this.locators.downgradedCuriousPlan,
      "Downgraded curious plan"
    );
    await expectVisible(
      this.locators.downgradeToCuriousPlanBtn,
      "Downgrade to curious plan button"
    );
    await this.locators.downgradeToCuriousPlanBtn.click();
  }

  @step("Click 'Downgrade' button for 'Committed' plan")
  async downgradeToCommittedPlan(): Promise<void> {
    await expectVisible(
      this.locators.downgradedCommittedPlan,
      "Downgraded committed plan"
    );
    await expectVisible(
      this.locators.downgradeToCommittedPlanBtn,
      "Downgrade to committed plan button"
    );
    await this.locators.downgradeToCommittedPlanBtn.click();
  }

  @step("Confirm to downgrade")
  async confirmToDowngrade(): Promise<void> {
    await expectVisible(
      this.locators.downgradePoster,
      "Persona in downgrade popup"
    );
    await expectVisible(this.locators.downgradeText, "Downgrade text in popup");
    await expectVisible(this.locators.downgradeBtn, "Downgrade button");
    await expectVisible(this.locators.seeMoreBtn, "See more button");
    await this.locators.downgradeBtn.click();
  }

  // Payment service methods
  @step("Fill 'Cardholder Name'")
  async fillCardHolderName(holderName: string): Promise<void> {
    await expectVisible(
      this.locators.cardHolderName,
      "Card holder input in payment page"
    );
    await this.locators.cardHolderName.fill(holderName);
  }

  @step("Fill 'Card Number'")
  async fillCardNumberInput(cardNumber: string): Promise<void> {
    await expectVisible(
      this.locators.cardNumberInput,
      "Card number input in payment page"
    );
    await this.locators.cardNumberInput.fill(cardNumber);
  }

  @step("Fill 'MM/YY'")
  async fillMonthAndYearInput(monthAndYear: string): Promise<void> {
    await expectVisible(
      this.locators.monthAndYearInput,
      "MMYY input in payment page"
    );
    await this.locators.monthAndYearInput.fill(monthAndYear);
  }

  @step("Fill 'CVC'")
  async fillCvcInput(cvc: string): Promise<void> {
    await expectVisible(this.locators.cvcInput, "CVC input in payment page");
    await this.locators.cvcInput.fill(cvc);
  }

  @step("Select country")
  async selectCountry(): Promise<void> {
    await expectVisible(
      this.locators.optionBtn,
      "Option with countries in payment page"
    );
    await this.locators.optionBtn.click();
    const country = this.page.getByText("Azerbaijan", { exact: true }).first();
    await country.click();
  }

  @step("Agree with terms")
  async agreeWithTerms(): Promise<void> {
    await expectVisible(
      this.locators.termsCheckbox,
      "Terms checkbox in payment page"
    );
    await expectVisible(this.locators.termsText, "Terms text in payment page");
    await this.locators.termsCheckbox.click();
  }

  @step("Click 'Pay' button")
  async payForThePlan(): Promise<void> {
    await expectVisible(this.locators.payBtn, "Pay button in payment page");
    await this.locators.payBtn.click();
  }

  @step("Click 'Try Again' button")
  async tryAgain(): Promise<void> {
    await expectVisible(this.locators.tryAgainBtn, "Try again button");
    await this.locators.tryAgainBtn.click();
  }

  // Go back methods
  @step("Click 'Go back to plans' button")
  async goBackToPlans(): Promise<void> {
    await expectVisible(this.locators.goBackBtn, "Go back to plans button");
    await this.locators.goBackBtn.click();
  }

  @step("Click 'See More' button")
  async clickSeeMoreBtn(): Promise<void> {
    await expectVisible(this.locators.seeMoreBtn, "See more button");
    await this.locators.seeMoreBtn.click();
  }

  @step("Click 'Back to Plans' button")
  async backToPlans(): Promise<void> {
    await expectVisible(this.locators.goBackToPlansBtn, "Back to plans button");
    await this.locators.goBackToPlansBtn.click();
  }

  @step("Click 'Go Back' button")
  async goBack(): Promise<void> {
    await expectVisible(this.locators.pointsGoBackBtn, "Go back button");
    await this.locators.pointsGoBackBtn.click();
  }

  // Wait for active plan methods
  @step("Wait for active plan")
  async waitForActivePlan(
    activePlan: Locator,
    activePlanInHeader: Locator,
    activePlanName: string
  ): Promise<void> {
    let retries = 0;
    const maxRetries = 10;

    while (
      !(await isVisible(activePlan)) &&
      !(await isVisible(activePlanInHeader))
    ) {
      if (retries++ >= maxRetries) {
        throw new Error(
          `❌ The active ${activePlanName} plan is still not visible after ${maxRetries} retries to reload page.\n` +
            `The active ${activePlanName} plan is taking too long to load or the subscription was not successfully completed`
        );
      }
      console.log(
        `Attempt ${retries}: reload the page for checking active plan`
      );
      await this.page.reload();
      await this.page.waitForTimeout(3000);
    }
    console.log(
      `✅ The active ${activePlanName} plan is visible after ${retries} retries to reload page`
    );
  }

  // G-point methods
  @step("Check g-point balance")
  async checkGPointBalance(): Promise<number> {
    const pointsLocator = this.page
      .locator("div")
      .filter({ hasText: /^\d+\s*G-points$/ })
      .first();
    await expectVisible(pointsLocator, "G-point balance");
    const balance = parseInt(await pointsLocator.innerText(), 10);
    return balance;
  }

  @step("Wait for actual g-point balance")
  async waitForActualGPointBalance(
    diff: number,
    point: number,
    before: number,
    after: number
  ): Promise<void> {
    let retries = 0;
    const maxRetries = 10;

    while (!(diff === point)) {
      if (retries++ >= maxRetries) {
        throw new Error(
          `❌ Incorrect g-point balance\n` +
            `Previous balance: ${before}\n` +
            `Added points: ${after - before}\n` +
            `Expected balance: ${before + point}\n` +
            `Actual balance: ${after}`
        );
      }
      console.log(
        `Attempt ${retries}: reload the page for checking actual g-point balance`
      );
      await this.page.reload();
      await this.page.waitForTimeout(3000);
    }
    console.log(
      `✅ Correct g-point balance\n` +
        `Previous balance: ${before}\n` +
        `Added points: ${after - before}\n` +
        `Expected balance: ${before + point}\n` +
        `Actual balance: ${after}`
    );
  }

  @step("Check g-points popup")
  async checkPointsPopup(): Promise<void> {
    await expectVisible(this.locators.addPointsBtn, "Add points button");
    await this.locators.addPointsBtn.click();
    await expectVisible(this.locators.pointsPopupHeader, "Points popup header");
  }

  @step("Purchase g-points")
  async purchasePoints(amount: string): Promise<void> {
    const points = this.page.getByRole("button", { name: `$${amount}` });
    await expectVisible(points, `Point amount: ${amount}`);
    await points.click();
    await expectVisible(this.locators.purchasePointsBtn, "Add G-points button");
    await this.locators.purchasePointsBtn.click();
  }

  @step("Confirm purchased g-points")
  async confirmPurchasedPoints(point: string): Promise<void> {
    const confirmPoint = this.page.getByRole("heading", {
      name: `You’ve just loaded ${point} G-`,
    });
    await expectVisible(confirmPoint, `Confirm purchased ${point} points`);
    await expectVisible(this.locators.confirmBtn, "Confirm button");
    await this.locators.confirmBtn.click();
  }
}
