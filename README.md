# 🚀 My CI/CD App

A JavaScript calculator application built to demonstrate **Git, GitHub, GitHub Actions, Continuous Integration (CI), and Continuous Deployment (CD)** using a feature-branch development workflow.

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blue?logo=githubactions)](https://github.com/features/actions)
[![Project Status](https://img.shields.io/badge/Status-Active-success)](https://github.com/Ujjwalpaliwal/my-cicd-app)

[![GitHub Stars](https://img.shields.io/github/stars/Ujjwalpaliwal/my-cicd-app?style=social)](https://github.com/Ujjwalpaliwal/my-cicd-app/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/Ujjwalpaliwal/my-cicd-app?style=social)](https://github.com/Ujjwalpaliwal/my-cicd-app/network/members)
[![GitHub Issues](https://img.shields.io/github/issues/Ujjwalpaliwal/my-cicd-app)](https://github.com/Ujjwalpaliwal/my-cicd-app/issues)
[![Last Commit](https://img.shields.io/github/last-commit/Ujjwalpaliwal/my-cicd-app)](https://github.com/Ujjwalpaliwal/my-cicd-app/commits/main)

---

## 📌 About the Project

**My CI/CD App** is a hands-on project designed to understand how software development teams manage code, collaborate through Git, automate testing, and validate changes using GitHub Actions.

The project uses a simple calculator application to implement a practical Git-based development workflow. The main objective is to understand how developers can safely introduce new features without directly modifying the `main` branch.

## ✨ Features

- ➕ Addition
- ➖ Subtraction
- ✖️ Multiplication
- 🧪 Automated testing using Node.js
- 🌿 Git feature-branch workflow
- 🔀 Pull Request-based integration
- ⚙️ GitHub Actions CI workflow
- ✅ Automated code validation

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Application logic |
| Node.js | Runtime environment |
| Git | Version control |
| GitHub | Code hosting and collaboration |
| GitHub Actions | CI/CD automation |

## 📂 Project Structure

```text
my-cicd-app/
├── .github/
│   └── workflows/
│       └── *.yml          # GitHub Actions workflow files
├── app.js                 # Calculator functionality
├── test.js                # Automated test cases
├── package.json           # Project configuration
└── README.md              # Project documentation
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ujjwalpaliwal/my-cicd-app.git
```

### 2. Navigate to the project

```bash
cd my-cicd-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run automated tests

```bash
node test.js
```

Expected output:

```text
All tests passed successfully
```

## 🔄 CI/CD Pipeline

This project uses **GitHub Actions** to automate validation of code changes.

### Workflow

1. Create a feature branch.
2. Implement a feature or fix.
3. Commit changes and push the branch to GitHub.
4. Open a Pull Request targeting `main`.
5. GitHub Actions runs the configured workflow.
6. Automated tests validate the changes.
7. Review and merge the Pull Request after the required checks pass.

### CI Workflow Architecture

```mermaid
flowchart TD
    A[Developer] --> B[Create Feature Branch]
    B --> C[Write Code]
    C --> D[Commit Changes]
    D --> E[Push to GitHub]
    E --> F[Create Pull Request]
    F --> G[GitHub Actions]
    G --> H[Run Automated Tests]
    H --> I{Tests Passed?}
    I -->|Yes| J[Review and Merge PR]
    I -->|No| K[Fix Errors]
    K --> C
    J --> L[Main Branch Updated]
```

> **Note:** The workflow currently demonstrates automated CI validation. Continuous deployment requires a configured deployment target and deployment job.

## 🌿 Git Branching Strategy

The project follows a feature-branch development approach. Each feature is developed on its own branch and integrated through a Pull Request.

Example:

```text
main
 ├── feature/multiplication
 └── feature/subtraction
```

### Useful Git Commands

**Check current branch**

```bash
git branch
```

**Create a feature branch**

```bash
git switch -c feature/new-feature
```

**Stage and commit changes**

```bash
git add .
git commit -m "Add new functionality"
```

**Push a feature branch**

```bash
git push -u origin feature/new-feature
```

**Switch to main and update it**

```bash
git switch main
git pull origin main
```

## 🧪 Testing

Run the Node.js test script to validate calculator functionality:

```bash
node test.js
```

Automated tests help identify issues before changes are integrated into the `main` branch.

## 🎯 Learning Objectives

Through this project, I am exploring:

- Git fundamentals and branching.
- Feature branches and collaborative development.
- Pull Requests and code integration.
- GitHub Actions workflow configuration.
- Continuous Integration (CI).
- Automated testing.
- CI validation during Pull Requests.
- Debugging failed GitHub Actions workflows.
- Managing local and remote branches.

## 🚀 Future Improvements

- [ ] Add division functionality.
- [ ] Introduce Jest for advanced unit testing.
- [ ] Add code coverage reporting.
- [ ] Implement ESLint for code quality.
- [ ] Configure automated deployment.
- [ ] Introduce Docker-based builds.
- [ ] Add branch protection rules.
- [ ] Implement release automation.

## 👨‍💻 Author

**Ujjwal Paliwal**

AI & ML Engineer | Full-Stack Developer | Founder

- GitHub: [@Ujjwalpaliwal](https://github.com/Ujjwalpaliwal)
- LinkedIn: [Ujjwal Paliwal](https://linkedin.com/in/ujjwalpaliwal)

---

⭐ If you find this project useful, consider giving it a star!

Built with ❤️ by [Ujjwal Paliwal](https://github.com/Ujjwalpaliwal)

