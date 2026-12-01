

# Playwright Architecture

## 1. Introduction

Playwright is a browser automation framework used to test web applications.

It allows us to automate browser actions such as:

- Opening web pages
- Clicking buttons
- Filling forms
- Handling dropdowns
- Verifying page content
- Taking screenshots
- Testing across Chromium, Firefox, and WebKit

To understand how Playwright works, it is important to understand its architecture and how the test code communicates with the browser.

## 2. High-Level Architecture

Playwright has several internal components that work together to execute browser automation commands.

```text
Test Code
    |
    v
Playwright Test Runner
    |
    v
Playwright Client API
    |
    | Playwright protocol messages
    | Local IPC (commonly a pipe)
    v
Playwright Internal Driver Process
    |
    v
Browser Automation
    |
    v
Browser Engine
    |
    v
Web Application
```

### Component responsibilities

| Component | Responsibility |
|---|---|
| Test Code | Contains test cases and browser actions |
| Playwright Test Runner | Executes tests, manages fixtures, retries, and parallel execution |
| Playwright Client API | Provides APIs such as `page.goto()`, `locator.click()`, and `expect()` |
| Playwright Internal Driver Process | Handles communication and coordinates browser automation |
| Browser Automation | Performs browser-specific automation operations |
| Browser Engine | Runs the browser and renders the web application |
| Web Application | The application being tested |

This is a simplified conceptual diagram. The exact internal flow can vary depending on the language, browser, and connection method.

## 3. Playwright Client API

The Playwright Client API is the interface we use in our test code.

For example:

```typescript
import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page).toHaveTitle(/Example Domain/);
});
```

In this example:

- `page.goto()` navigates to the website.
- `page` represents a browser tab or page.
- `expect()` verifies the expected result.

We write commands using the Playwright API. Playwright handles the internal communication required to execute those commands in the browser.

## 4. Playwright Internal Driver Process

Playwright uses an internal driver process as part of its architecture.

This process helps coordinate communication between the Playwright client and browser automation components.

**Important:** This is not a standalone Selenium-style browser driver such as ChromeDriver or GeckoDriver.

For a Node.js project, Playwright includes the client-side package and the internal components needed to communicate with the browsers.

## 5. Communication Between Components

Playwright uses its own protocol to communicate commands, responses, and events between components.

For example, when we write:

```typescript
await page.goto('https://example.com');
```

Conceptually, the following happens:

1. The test calls the Playwright Client API.
2. Playwright creates a navigation command.
3. The command is sent through the communication channel.
4. The internal Playwright process handles the command.
5. Browser automation performs the navigation.
6. The browser loads the requested page.
7. The result is communicated back to the test.

There are different communication methods depending on how Playwright is running.

## 6. What Is WebSocket?

WebSocket is a communication protocol that allows two systems to exchange messages through a persistent, two-way connection.

Unlike a typical HTTP request, where the client sends a request and receives a response, WebSocket allows both sides to send messages over the same open connection.

### How WebSocket works

A WebSocket connection starts with an HTTP handshake.

```text
Client                         Server
  |                               |
  |------ HTTP Upgrade Request -->|
  |                               |
  |<--- 101 Switching Protocols --|
  |                               |
  |====== WebSocket Connection ===|
  |                               |
  |------ Message --------------->|
  |<----- Message ----------------|
  |------ Message --------------->|
  |<----- Message ----------------|
```

After the handshake, the connection remains open until it is closed.

Both sides can send messages through this connection.

### Why is WebSocket useful?

| Feature | Explanation |
|---|---|
| Persistent connection | Keeps the connection open |
| Two-way communication | Both client and server can send messages |
| Low communication overhead | Avoids creating a new HTTP connection for every message |
| Event communication | Allows messages and events to be exchanged |

## 7. How Playwright Uses WebSocket

Playwright supports WebSocket communication when connecting to a remote Playwright browser server.

For example, a test running on one machine can communicate with a browser running on another machine.

### Remote Playwright architecture

```text
Machine A                         Machine B
(Test Machine)                    (Remote Machine)

Test Code
    |
    v
Playwright Client
    |
    |
    +========= WebSocket =========+
                                  |
                                  v
                         Playwright Server
                                  |
                                  v
                         Browser Automation
                                  |
                                  v
                            Browser
                                  |
                                  v
                            Web Application
```

### Example

The following is a simplified example of starting a Playwright browser server.

**Server side:**

```typescript
import { chromium } from 'playwright';

const browserServer = await chromium.launchServer();

console.log(browserServer.wsEndpoint());
```

The server exposes a WebSocket endpoint that a client can use to connect.

**Client side:**

```typescript
import { chromium } from 'playwright';

const browser = await chromium.connect('YOUR_WEBSOCKET_ENDPOINT');

const context = await browser.newContext();
const page = await context.newPage();

await page.goto('https://example.com');
```

Here:

- `launchServer()` starts a Playwright-managed browser server.
- `wsEndpoint()` provides the connection endpoint.
- `connect()` connects the client to that browser server.
- The client sends Playwright commands through the connection.

The server process must remain running while clients use it.

## 8. Local Communication vs Remote Communication

Playwright does not always use WebSocket for communication.

The communication method depends on the execution setup.

### Local execution

When the test and browser are running on the same machine, Playwright commonly uses local inter-process communication, such as a pipe, between the client and its internal process.

```text
Test Code
    |
    v
Playwright Client
    |
    | Local IPC / Pipe
    |
    v
Playwright Internal Process
    |
    v
Browser Automation
    |
    v
Local Browser
```

### Remote execution

When connecting to a remote Playwright browser server, Playwright can use WebSocket communication.

```text
Local Machine                    Remote Machine

Test Code
    |
    v
Playwright Client
    |
    |
    +========= WebSocket =========+
                                  |
                                  v
                         Playwright Server
                                  |
                                  v
                              Browser
```

### Comparison

| Area | Local Execution | Remote Execution |
|---|---|---|
| Test location | Same machine as the browser setup | Can be on a different machine |
| Communication | Local IPC, commonly a pipe | WebSocket |
| Connection | Local process communication | Network connection |
| Browser location | Local machine | Remote machine |

## 9. Playwright Protocol vs WebSocket

These two concepts are related, but they are not the same.

| Concept | Meaning |
|---|---|
| Playwright Protocol | Defines the messages and commands exchanged between Playwright components |
| WebSocket | A communication protocol that can transport those messages |
| Pipe | A local communication channel used for inter-process communication |

For example:

When a client sends a browser navigation command, Playwright uses its protocol to represent the command.

When connecting to a remote browser server, WebSocket can transport that protocol message.

**Simple way to remember:**

- Playwright Protocol defines what messages are exchanged.
- WebSocket defines how messages can travel over a network.
- Pipe provides a local communication channel between processes.

## 10. CDP (Chrome DevTools Protocol)

CDP stands for Chrome DevTools Protocol.

It is a protocol that allows tools to communicate with Chromium-based browsers and control browser functionality.

It supports operations such as:

- Inspecting pages
- Monitoring network activity
- Working with browser targets
- Accessing browser debugging capabilities

### How Playwright supports CDP

Playwright provides CDP-specific APIs for certain Chromium use cases.

For example:

```typescript
const client = await context.newCDPSession(page);

await client.send('Network.enable');
```

This creates a CDP session and enables network events for that page.

Playwright also provides:

```typescript
const browser = await chromium.connectOverCDP(
  'http://localhost:9222'
);
```

This connects to an existing Chromium-based browser through its CDP endpoint.

### Important points

- CDP is specific to Chromium-based browsers.
- Playwright is not simply a CDP wrapper.
- Normal Playwright automation uses Playwright's own architecture.
- CDP APIs are useful when Chromium-specific functionality is required.
- Firefox and WebKit do not use Chrome DevTools Protocol.

## 11. Browser Engines

Playwright supports three browser engine families.

| Playwright Browser | Browser Engine | JavaScript Engine |
|---|---|---|
| Chromium | Blink | V8 |
| Firefox | Gecko | SpiderMonkey |
| WebKit | WebKit | JavaScriptCore |

### What is a browser engine?

A browser engine is responsible for processing web content and rendering web pages.

For example:

When we open a website:

1. The browser receives HTML, CSS, and JavaScript.
2. The browser engine processes the content.
3. The rendering engine builds and displays the page.
4. The JavaScript engine executes JavaScript code.

Playwright allows us to run tests against different browser engines to check application behaviour across browsers.

**Note:** Playwright's WebKit browser is based on the WebKit engine. It is not the same as launching the installed Apple Safari application.

## 12. Browser Contexts

A Browser Context represents an isolated browser session.

It allows multiple independent sessions to run within the same browser instance.

For example, imagine testing an application with two different users:

- User A logs in with one account.
- User B logs in with another account.

Each user can have a separate browser context.

```text
Browser
   |
   +----------------------+
   |                      |
   v                      v
Context A              Context B
   |                      |
   v                      v
Page A                 Page B
   |                      |
   v                      v
User A                 User B
```

Each context maintains separate session information, such as:

- Cookies
- Local storage
- Session storage
- Permissions

### Why are Browser Contexts useful?

| Benefit | Explanation |
|---|---|
| Test isolation | One test's browser state does not affect another |
| Multiple users | Different users can use separate sessions |
| Parallel testing | Independent contexts can support concurrent tests |
| Clean sessions | Tests can start with fresh browser state |

In Playwright Test, a fresh browser context is normally provided for each test through its built-in fixtures.

