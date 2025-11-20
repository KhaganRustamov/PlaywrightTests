import { Page, Locator } from "@playwright/test";

interface SubscriptionPlanLocators {
  heading: Locator;
  activeChatterPlan: Locator;
  activeCuriousPlan: Locator;
  activeCommittedPlan: Locator;
  activeAllInPlan: Locator;
  activeChatterPlanInHeader: Locator;
  activeCuriousPlanInHeader: Locator;
  activeCommittedPlanInHeader: Locator;
  activeAllInPlanInHeader: Locator;
  downgradedChatterPlan: Locator;
  downgradedCuriousPlan: Locator;
  downgradedCommittedPlan: Locator;
}

interface SubscriptionButtonsLocators {
  curiousBtn: Locator;
  committedBtn: Locator;
  allInBtn: Locator;
  downgradeToCommittedPlanBtn: Locator;
  downgradeToCuriousPlanBtn: Locator;
  downgradeToChatterPlanBtn: Locator;
}

interface SubscriptionPaymentLocators {
  cardHolderName: Locator;
  cardNumberInput: Locator;
  monthAndYearInput: Locator;
  cvcInput: Locator;
  optionBtn: Locator;
  termsText: Locator;
  termsCheckbox: Locator;
  payBtn: Locator;
}

interface SubscriptionResultLocators {
  curiousPlanText: Locator;
  committedPlanText: Locator;
  allInPlanText: Locator;
  confirmBtn: Locator;
  failedCuriousPlan: Locator;
  failedCommittedPlan: Locator;
  failedAllInPlan: Locator;
}

interface SubscriptionDowngradeLocators {
  downgradePoster: Locator;
  downgradeText: Locator;
  seeMoreBtn: Locator;
  downgradeBtn: Locator;
  goBackBtn: Locator;
  goBackToPlansBtn: Locator;
  tryAgainBtn: Locator;
}

interface SubscriptionPointsLocators {
  addPointsBtn: Locator;
  purchasePointsBtn: Locator;
  pointsPopupHeader: Locator;
  failedPayment: Locator;
  pointsGoBackBtn: Locator;
}

interface SubscriptionAuthLocators {
  signIn: Locator;
  signUp: Locator;
  emailAuthBtn: Locator;
}

export interface SubscriptionLocators
  extends SubscriptionPlanLocators,
    SubscriptionButtonsLocators,
    SubscriptionPaymentLocators,
    SubscriptionResultLocators,
    SubscriptionDowngradeLocators,
    SubscriptionPointsLocators,
    SubscriptionAuthLocators {}
