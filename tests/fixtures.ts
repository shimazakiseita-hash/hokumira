import { test as base, expect } from "@playwright/test";

export const FORM_ENDPOINT = "https://form.example.invalid/submit";
export const ORIGIN = "http://localhost:3100";

export const test = base.extend({
  context: async ({ context }, run) => {
    await context.route("**/*", (route) => {
      const url = new URL(route.request().url());
      return url.origin === ORIGIN ? route.continue() : route.abort();
    });
    await run(context);
  },
  page: async ({ page }, run) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await run(page);
    expect(errors, "未処理のページ例外").toEqual([]);
  },
});

export { expect };
