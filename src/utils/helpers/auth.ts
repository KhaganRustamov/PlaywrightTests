import { expectVisible } from "./assertions";
import { stepFn } from "../decorators";

const checkIfSignedIn = stepFn(
  "Check authorization completion",
  async (page) => {
    try {
      // Check profile visibility
      await expectVisible(
        page.getByRole("link", { name: "Profile" }),
        "Profile"
      );
      console.log("✅ Profile is visible - user is signed in");
    } catch (error) {
      console.log(
        "❌ Profile not found — user appears to NOT be logged in or authState.json is invalid"
      );
      throw new Error("User not logged in — check authState.json or session");
    }
  }
);

const startAuth = stepFn(
  "Start authorization",
  async (page, authType: string) => {
    if (authType === "header") {
      const signIn = page.getByRole("link", { name: "Sign in" });
      await expectVisible(signIn, "Sign in link in header");
      await signIn.click();
      await page.waitForURL("https://demo.girlfriend.ai/auth/signin");
    } else {
      const signIn = page
        .locator('[id^="mantine-"][id$="-body"]')
        .getByRole("link", { name: "Sign in" });
      await expectVisible(signIn, "Sign in link in popup");
      await signIn.click();
      const emailAuthBtn = page.getByRole("link", {
        name: "Continue with Email",
      });
      await expectVisible(emailAuthBtn, "Continue with email button");
      const googleLoginBtn = page
        .getByRole("button", { name: "Continue with Google" })
        .first();
      await expectVisible(googleLoginBtn, "Continue with Google button");
    }
  }
);

const continueWithEmail = stepFn("Continue with email", async (page) => {
  const emailAuthBtn = page
    .getByRole("link", {
      name: "Continue with Email",
    })
    .first();
  await expectVisible(emailAuthBtn, "Continue with email button");
  await emailAuthBtn.click();
  await page.waitForURL("https://demo.girlfriend.ai/auth/signin/email");
});

const authWithEmail = stepFn("Authorization with email", async (page) => {
  const emailInput = page.getByRole("textbox", { name: "Email" });
  await expectVisible(emailInput, "Email input");
  await emailInput.fill(process.env.AUTH_EMAIL);
  const passwordInput = page.getByRole("textbox", { name: "Password" });
  await expectVisible(passwordInput, "Password input");
  await passwordInput.fill(process.env.AUTH_PASSWORD);
  const signInBtn = page.getByRole("button", { name: "Sign in" }).first();
  await expectVisible(signInBtn, "Sign in button");
  await signInBtn.click();
});

export { checkIfSignedIn, startAuth, continueWithEmail, authWithEmail };
