const AUTH: { username: string; password: string } = {
  username: process.env.DEMO_USERNAME ?? "",
  password: process.env.DEMO_PASSWORD ?? "",
};

const BASE_URL = process.env.BASE_URL ?? "";
const ONBOARDING = "/onboarding";
const SUBSCRIPTION = "/subscription";
const PROFILE = "/profile";

export { AUTH, BASE_URL, ONBOARDING, SUBSCRIPTION, PROFILE };
