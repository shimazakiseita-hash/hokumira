import type { Page } from "@playwright/test";
import { contact, inquiryTypes } from "../src/content/site";
import { test, expect, FORM_ENDPOINT } from "./fixtures";

async function fillForm(page: Page) {
  const type = page.getByRole("radio", { name: inquiryTypes[0].label, exact: true });
  await page.locator("label").filter({ has: type }).click();
  await expect(type).toBeChecked();
  await page.locator('[name="name"]').fill("テスト 太郎");
  await page.locator('[name="organization"]').fill("テスト団体");
  await page.locator('[name="email"]').fill("test@example.invalid");
  await page.locator('[name="message"]').fill("お問い合わせのテストです。");
  await page.getByRole("checkbox", { name: contact.labels.consent }).check();
}

test("未入力ではエラーが出て送信されない", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") requests.push(request.url());
  });
  await page.route(FORM_ENDPOINT, (route) => route.fulfill({ json: { ok: true } }));
  await page.goto("/contact");
  await page.getByRole("button", { name: contact.submit }).click();
  for (const message of Object.values(contact.errors)) {
    await expect(page.getByText(message, { exact: true })).toBeVisible();
  }
  await page.waitForTimeout(300);
  expect(requests).toEqual([]);
});

for (const status of [200, 500]) {
  test(`送信先が${status}を返す`, async ({ page }) => {
    const submissions: unknown[] = [];
    await page.route(FORM_ENDPOINT, async (route) => {
      expect(route.request().method()).toBe("POST");
      submissions.push(route.request().postDataJSON());
      await route.fulfill({ status, json: { ok: status === 200 } });
    });
    await page.goto("/contact");
    await fillForm(page);
    await page.getByRole("button", { name: contact.submit }).click();
    if (status === 200) {
      await expect(page.getByRole("status")).toContainText(contact.success);
      await expect(page.locator("form")).toHaveCount(0);
    } else {
      const error = page.locator("form").getByRole("alert");
      await expect(error).toHaveText(contact.error);
      await expect(error).toBeVisible();
    }
    expect(submissions).toEqual([{
      type: inquiryTypes[0].value,
      name: "テスト 太郎",
      organization: "テスト団体",
      email: "test@example.invalid",
      message: "お問い合わせのテストです。",
      _gotcha: "",
      consent: "yes",
    }]);
  });
}
