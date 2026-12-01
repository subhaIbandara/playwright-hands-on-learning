import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {

    // Browser launched
    let browser: Browser = await chromium.launch({headless: false});
    // Context created
    let context: BrowserContext = await browser.newContext();
    // Page opened
    let page = await context.newPage();

    await page.goto("https://example.com");
    // Title: Validate Example Domain
    console.log("Title:", await page.title());)

    // Cleanup — reverse order
    await page.close();
    await context.close();
    await browser.close()
}

run();
