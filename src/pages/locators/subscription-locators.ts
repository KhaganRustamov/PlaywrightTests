import { Page } from "@playwright/test";
import { SubscriptionLocators } from "../interfaces/subscription-interfaces";

export const subscriptionLocators = (page: Page): SubscriptionLocators => ({
  // SubscriptionPlanLocators
  heading: page.getByRole("heading", {
    name: "Ready for something deeper?",
  }),
  activeChatterPlan: page.getByText(
    "ChatterLet’s get to know each otherFree Forever100 G-pointsSign up bonusYou're"
  ),
  activeCuriousPlan: page
    .getByText(
      "CuriousYou've got my attention. Maybe too much$9.99 / month150 G-points/"
    )
    .first(),
  activeCommittedPlan: page
    .getByText(
      "CommittedIt's more than a connection now. It's us$29.99 / month500 G-points/"
    )
    .first(),
  activeAllInPlan: page.getByText(
    "All inYou're not just close. You're inside$79.99 / month1500 G-points/monthAnd"
  ),

  activeChatterPlanInHeader: page
    .locator("div")
    .filter({ hasText: /^Chatter$/ }),
  activeCuriousPlanInHeader: page
    .locator("div")
    .filter({ hasText: /^Curious$/ }),
  activeCommittedPlanInHeader: page
    .locator("div")
    .filter({ hasText: /^Committed$/ }),
  activeAllInPlanInHeader: page.locator("div").filter({ hasText: /^All in$/ }),

  downgradedChatterPlan: page.getByText(
    "ChatterLet’s get to know each otherFree Forever100 G-pointsSign up"
  ),
  downgradedCuriousPlan: page
    .getByText(
      "CuriousYou've got my attention. Maybe too much$9.99 / month150 G-points/"
    )
    .first(),
  downgradedCommittedPlan: page
    .getByText(
      "CommittedIt's more than a connection now. It's us$29.99 / month500 G-points/"
    )
    .first(),

  // SubscriptionButtonsLocators
  curiousBtn: page.getByRole("button", { name: "Get closer" }),
  committedBtn: page.getByRole("button", { name: "Go deeper" }),
  allInBtn: page.getByRole("button", { name: "All in" }),
  downgradeToCommittedPlanBtn: page
    .locator("div")
    .filter({ hasText: /^500 G-points\/monthAnd you can get moreDowngrade$/ })
    .getByRole("button"),
  downgradeToCuriousPlanBtn: page
    .locator("div")
    .filter({ hasText: /^150 G-points\/monthAnd you can get moreDowngrade$/ })
    .getByRole("button"),
  downgradeToChatterPlanBtn: page
    .locator("div")
    .filter({ hasText: /^100 G-pointsSign up bonusDowngrade$/ })
    .getByRole("button"),

  // SubscriptionPaymentLocators
  cardHolderName: page.getByPlaceholder("Cardholder name"),
  cardNumberInput: page.getByPlaceholder("Card number"),
  monthAndYearInput: page.getByPlaceholder("MM/YY"),
  cvcInput: page.getByPlaceholder("CVC"),
  optionBtn: page.locator(".css-1rl3jer-indicatorContainer"),
  termsText: page
    .getByTestId("main-column")
    .locator("div")
    .filter({ hasText: "I agree with the Terms &" })
    .first(),
  termsCheckbox: page.getByTestId("checkbox-control"),
  payBtn: page.getByRole("button", { name: "Pay $" }),

  // SubscriptionResultLocators
  curiousPlanText: page.getByRole("heading", {
    name: "Your plan is Curious now Feeling serious? 😏",
  }),
  committedPlanText: page.getByRole("heading", {
    name: "Your plan is Committed now Feeling serious? 😏",
  }),
  allInPlanText: page.getByRole("heading", {
    name: "Your plan is All in now Feeling serious? 😏",
  }),
  confirmBtn: page.getByRole("button", {
    name: "Let's make it real",
  }),
  failedCuriousPlan: page.getByText(
    "Not quite Curious yet Plan update failed 💔One more try could change"
  ),
  failedCommittedPlan: page.getByText(
    "Not quite Committed yet Plan update failed 💔One more try could change"
  ),
  failedAllInPlan: page.getByText(
    "Not quite All in yet Plan update failed 💔One more try could change"
  ),

  // SubscriptionDowngradeLocators
  downgradePoster: page.getByRole("img", { name: "Poster" }),
  downgradeText: page.getByText(
    "You'll never meet the version of me you needed most 🎭Here's what you'll be"
  ),
  seeMoreBtn: page.getByRole("button", { name: "I want to see more" }),
  downgradeBtn: page
    .getByLabel("You'll never meet the version")
    .getByRole("button", { name: "Downgrade" }),
  goBackBtn: page.getByRole("button", { name: "Go back to plans" }),
  goBackToPlansBtn: page.getByRole("button", { name: "Back to plans" }),
  tryAgainBtn: page.getByRole("button", { name: "Try again" }),

  // SubscriptionPointsLocators
  addPointsBtn: page.getByRole("button", { name: "Add points" }),
  purchasePointsBtn: page.getByRole("button", { name: "Add G-points" }),
  pointsPopupHeader: page.getByRole("heading", {
    name: "Get to the G-point 🔥",
  }),
  failedPayment: page.getByText("Payment failedOne more try"),
  pointsGoBackBtn: page.getByRole("button", { name: "Go back" }),

  // SubscriptionAuthLocators
  signIn: page.getByRole("link", { name: "Sign in" }),
  signUp: page.getByRole("link", { name: "Sign up get 100 G-points" }),
  emailAuthBtn: page.getByRole("link", { name: "Continue with Email" }),
});
