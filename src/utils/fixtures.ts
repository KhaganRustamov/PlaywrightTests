import { test as base } from "@playwright/test";
import { AUTH } from "./constants";
import { Discover } from "../pages/Discover";
import { Subscription } from "../pages/subscription";

type AllFixtures = {
  discover: Discover;
  subscription: Subscription;
  customPage: any;
};

exports.test = base.extend<AllFixtures>({
  context: async ({ browser }, use) => {
    const context = await browser.newContext({
      permissions: [],
      httpCredentials: AUTH,
      recordVideo: { dir: "videos/" },
    });
    await use(context);
    await context.close();
  },
  customPage: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },
  discover: async ({ customPage }, use) => {
    const discover = new Discover(customPage);
    await use(discover);
  },
  subscription: async ({ customPage }, use) => {
    const subscription = new Subscription(customPage);
    await use(subscription);
  },
});
