# playwright-hands-on-learning
This repository contains my learning exercises, experiments, and hands-on practice as part of the [**LearningPlaywright4x**](https://github.com/PramodDutta/LearningPlaywright4x) learning journey, a batch by **The Testing Academy**, led by **Pramod Dutta**.

I'm using this repository to explore and practise Playwright with TypeScript through practical exercises, coding examples, automation techniques, and real-world testing scenarios.

My goal is to strengthen my programming and test automation skills, learn industry best practices, and build a solid foundation in modern end-to-end testing.

Learning by doing, one test at a time! 🚀



A hands-on learning repository for exploring **Playwright with TypeScript**, practising automation concepts, and building practical knowledge step by step.

Each exercise and learning note focuses on a specific Playwright concept, helping to understand both how to write automated tests and how Playwright works internally.

## Setup

### Prerequisites

- Node.js
- npm
- Git
- VS Code (recommended)

### Clone the repository

```bash
git clone https://github.com/subhaIbandara/playwright-hands-on-learning.git
```

### Navigate to the project

```bash
cd playwright-hands-on-learning
```

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

## Project Structure

```text
playwright-hands-on-learning/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── artifacts/
│
├── tests/
│
├── docs/
│   └── playwright-architecture.md
│
├── .gitignore
├── LICENSE
├── README.md
├── package.json
├── package-lock.json
└── playwright.config.ts
```

### Folder and File Description

| Folder / File | Description |
|---|---|
| `tests/` | Contains Playwright test cases and hands-on exercises |
| `artifacts/` | Stores learning-related artifacts and outputs |
| `docs/` | Contains detailed learning notes and technical documentation |
| `.github/workflows/` | Contains GitHub Actions workflow configurations |
| `playwright.config.ts` | Playwright test runner configuration |
| `package.json` | Project metadata and dependencies |
| `package-lock.json` | Locks dependency versions |
| `.gitignore` | Defines files and folders Git should ignore |
| `README.md` | Main project documentation |
| `LICENSE` | Repository license |

## Run Tests

Run all Playwright tests:

```bash
npx playwright test
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

Open Playwright UI mode:

```bash
npx playwright test --ui
```

Open the HTML report:

```bash
npx playwright show-report
```
## CI

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs the suite on every push and pull request to `main` / `master` and uploads the HTML report as a build artifact.

