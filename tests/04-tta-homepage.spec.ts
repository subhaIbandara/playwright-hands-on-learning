import { test, expect } from "@playwright/test";

test("Validate Test Academy URL", async({ page }) => {

        await page.goto("https://www.sdetclub.com/");
        console.log("Title:", await page.title());
        await expect(page).toHaveTitle("Sign up | SDET Club");
});
