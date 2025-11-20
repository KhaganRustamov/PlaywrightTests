import { Page } from "@playwright/test";
import { expectVisible, expectHidden } from "./assertions";
import { stepFn } from "../decorators";

const closeCookies = stepFn("Close cookies", async (page: Page) => {
  const cookieButton = page.getByRole("button", { name: "Okay babe" });
  await expectVisible(cookieButton, "Cookies");
  await cookieButton.click();
});

const checkCookiesState = stepFn(
  "Check cookies state",
  async (page: Page, state: string) => {
    const cookieButton = page.getByRole("button", { name: "Okay babe" });

    if (state === "visible") {
      await expectVisible(cookieButton, "Okay babe button in cookies");
    } else {
      await expectHidden(cookieButton, "Okay babe button in cookies");
    }
  }
);

const infoAboutCookies = stepFn(
  "Check info about cookies",
  async (page: Page) => {
    const furtherInfoBtn = page.getByRole("button", {
      name: "Further info",
    });
    await expectVisible(furtherInfoBtn, "Further info button in cookies");
    await furtherInfoBtn.click();
    const cookieOptions = page.getByText("Cookie optionsEssential");
    await expectVisible(cookieOptions, "Cookie optionsEssential");
    const acceptAllBtn = page.getByRole("button", { name: "Accept all" });
    await expectVisible(acceptAllBtn, "Accept all button in cookies");
  }
);

export { closeCookies, checkCookiesState, infoAboutCookies };
