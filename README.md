# 🚀 My CI/CD App

A simple JavaScript calculator application built to learn and demonstrate **Git, GitHub, GitHub Actions, Continuous Integration (CI), and Continuous Deployment (CD) workflows** using a feature-branch development strategy.

\<p align="center">   \<img src="[https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Language-JavaScript-yellow?logo=javascript](https://img.shields.io/badge/Language-JavaScript-yellow?logo=javascript)" />   \<img src="[https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blue?logo=githubactions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blue?logo=githubactions)" />   \<img src="[https://img.shields.io/badge/Status-Active-success](https://img.shields.io/badge/Status-Active-success)" /> \</p>

\<p align="center">   \<a href="[https://github.com/Ujjwalpaliwal/my-cicd-app/stargazers](https://github.com/Ujjwalpaliwal/my-cicd-app/stargazers)">     \<img src="[https://img.shields.io/github/stars/Ujjwalpaliwal/my-cicd-app?style=social](https://img.shields.io/github/stars/Ujjwalpaliwal/my-cicd-app?style=social)" />   \</a>   \<a href="[https://github.com/Ujjwalpaliwal/my-cicd-app/network/members](https://github.com/Ujjwalpaliwal/my-cicd-app/network/members)">     \<img src="[https://img.shields.io/github/forks/Ujjwalpaliwal/my-cicd-app?style=social](https://img.shields.io/github/forks/Ujjwalpaliwal/my-cicd-app?style=social)" />   \</a>   \<a href="[https://github.com/Ujjwalpaliwal/my-cicd-app/issues](https://github.com/Ujjwalpaliwal/my-cicd-app/issues)">     \<img src="[https://img.shields.io/github/issues/Ujjwalpaliwal/my-cicd-app](https://img.shields.io/github/issues/Ujjwalpaliwal/my-cicd-app)" />   \</a>   \<a href="[https://github.com/Ujjwalpaliwal/my-cicd-app/commits/main](https://github.com/Ujjwalpaliwal/my-cicd-app/commits/main)">     \<img src="[https://img.shields.io/github/last-commit/Ujjwalpaliwal/my-cicd-app](https://img.shields.io/github/last-commit/Ujjwalpaliwal/my-cicd-app)" />   \</a> \</p>

---

## 📌 About the Project

**My CI/CD App** is a hands-on project designed to understand how modern software development teams manage code, collaborate through Git, automate testing, and validate changes using GitHub Actions.

The project uses a simple calculator application as a practical example to implement a complete Git-based development workflow.

The primary objective is to understand how developers can safely introduce new features without directly modifying the main branch.

## ✨ Features

- ➕ Addition
- ➖ Subtraction
- ✖️ Multiplication
- 🧪 Automated testing using Node.js
- 🔄 Git feature-branch workflow
- 🔀 Pull Request-based integration
- ⚙️ GitHub Actions CI/CD pipeline
- ✅ Automated validation of code changes

## 🛠️ Tech Stack

| Technology     | Purpose                        |
| -------------- | ------------------------------ |
| JavaScript     | Application logic              |
| Node.js        | Runtime environment            |
| Git            | Version control                |
| GitHub         | Code hosting and collaboration |
| GitHub Actions | CI/CD automation               |

## 📂 Project Structure

```text
my-cicd-app/
│
├── .github/
│   └── workflows/
│       └── CI/CD workflow configuration
│
├── app.js              # Calculator functionality
├── test.js             # Automated test cases
├── package.json        # Project configuration
└── README.md           # Project documentation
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

This project uses **GitHub Actions** to automate the validation of code changes.

### Workflow

1. Developer creates a feature branch.
2. Developer implements a new feature.
3. Changes are committed and pushed to GitHub.
4. A Pull Request is created targeting `main`.
5. GitHub Actions executes the configured CI workflow.
6. Automated tests validate the changes.
7. After successful review and validation, the Pull Request is merged into `main`.

### CI/CD Architecture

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

## 🌿 Git Branching Strategy

The project follows a feature-branch development approach.

Example branches:

```text
main
│
├── feature/multiplication
│
└── feature/subtraction
```

### Important Git Commands

```bash
# Check current branch
git branch

# Create a new feature branch
git switch -c feature/new-feature

# Stage changes
git add .

# Commit changes
git commit -m "Add new functionality"

# Push branch to GitHub
git push -u origin feature/new-feature

# Switch to main
git switch main

# Pull latest changes
git pull origin main
```

## 🧪 Testing

The project uses a Node.js test script to validate calculator functionality.

Run:

```bash
node test.js
```

The tests help identify issues before integrating changes into the main branch.

## 🎯 Learning Objectives

Through this project, I am exploring:

- Git fundamentals and advanced branching.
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
- [ ] Add automated deployment.
- [ ] Introduce Docker-based builds.
- [ ] Add branch protection rules.
- [ ] Implement release automation.

## 👨‍💻 Author

**Ujjwal Paliwal**

AI & ML Engineer | Full-Stack Developer | Founder

- GitHub: [@Ujjwalpaliwal](https://github.com/Ujjwalpaliwal)
- LinkedIn: [Ujjwal Paliwal](https://linkedin.com/in/ujjwalpaliwal)

---

\<p align="center">   ⭐ If you find this project useful, consider giving it a star! \</p>

\<p align="center">   Built with ❤️ by \<a href="[https://github.com/Ujjwalpaliwal](https://github.com/Ujjwalpaliwal)">Ujjwal Paliwal\</a> \</p>
