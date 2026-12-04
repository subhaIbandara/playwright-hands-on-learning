# Playwright Codegen

Playwright Codegen helps you create automated test code by recording your actions in a browser.

## 1. How to Use

Run the following command:

```bash
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
```

## 2. What Happens?

Two windows will open:

1. **Browser Window:** Opens the application. You can interact with it like a normal user by logging in, clicking buttons, and navigating pages.
2. **Playwright Inspector:** Displays the Playwright code generated automatically as you interact with the application.

For example, when you click the Login button, Codegen generates the corresponding Playwright click action.

## 3. When Can We Use It?

- **Beginners:** To learn Playwright syntax and understand browser automation.
- **Test Creation:** To quickly generate test code from manual interactions.
- **Locator Identification:** To identify suitable locators for page elements.
- **Quick Prototyping:** To create a starting point for new test scenarios.

## 4. Limitations

- **Manual Interaction Required:** You need to perform the actions yourself in the browser.
- **No Test Design:** It does not decide which test scenarios or test cases you should create.
- **Assertions Need Review:** You may need to add meaningful validations.
- **Code Review Required:** Generated code may contain unnecessary actions or need improvements.
- **No Guarantee of Reliability:** Tests may need better waits, test data, and error handling.

## 5. Important Note

Codegen is a starting point, not a complete test automation solution.

Always review, clean up, and improve the generated code before using it in your test suite.