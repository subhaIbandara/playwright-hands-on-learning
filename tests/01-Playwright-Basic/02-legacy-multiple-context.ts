import { chromium } from "playwright";

async function multiContext() {

    // Browser
    let browser = await chromium.launch({ headless: false });

    // Admin Context
    let adminContext = await browser.newContext();
    // Admin Page
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");
    console.log("Admin: on login page");

    // Viewer Context
    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com/login");
    console.log("Viewer: on login page");

    await adminContext.close();
    await viewerContext.close();
    await browser.close();
}

multiContext();