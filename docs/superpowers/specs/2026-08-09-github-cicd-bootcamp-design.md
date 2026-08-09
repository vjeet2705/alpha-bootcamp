# GitHub CLI, Remote Workflows & CI/CD Mastery — Design Document

## 1. Overview
An interactive lab expanding the user's Git mastery into cloud collaboration, remote repository management using the official GitHub CLI (`gh`), Pull Request code review workflows, and automated continuous integration pipelines via GitHub Actions (`.github/workflows/ci.yml`).

## 2. Target Audience & Goals
* **Target Audience**: Developer who has mastered local Git commands and wants to master team collaboration on GitHub.
* **Goal**: Build hands-on expertise with remote remotes, `gh` CLI tools, Pull Request creation & review, and automated CI/CD build/test pipelines.

## 3. Curriculum & Module Architecture

### Module 4: Remote Repositories & GitHub CLI (`gh`)
* **Lab 4.1: Installation & Authentication**
  * Commands: `brew install gh`, `gh auth login`
  * Goal: Authenticate terminal session with GitHub account.
* **Lab 4.2: Creating Remote Repository**
  * Commands: `gh repo create`
  * Goal: Create a new GitHub remote repo linked to `/Users/vjeet/AI_Projects/Alpha`.
* **Lab 4.3: Remote Tracking & Pushing**
  * Commands: `git push -u origin main`, `git remote -v`
  * Goal: Establish upstream tracking between local `main` and remote `origin/main`.

### Module 5: Pull Request & Code Review Workflows
* **Lab 5.1: Feature Branch & PR Creation**
  * Commands: `git switch -c feature/user-settings`, `gh pr create`
  * Goal: Open a structured Pull Request directly from the command line with summary & title.
* **Lab 5.2: PR Inspection & Review**
  * Commands: `gh pr list`, `gh pr diff`, `gh pr checks`
  * Goal: Inspect incoming changes and automated status checks.
* **Lab 5.3: PR Merging & Syncing**
  * Commands: `gh pr merge --squash --delete-branch`, `git pull origin main`
  * Goal: Merge PRs cleanly into `main` on GitHub and sync local repository.

### Module 6: GitHub Actions CI/CD Pipelines
* **Lab 6.1: Workflow Configuration**
  * File: `.github/workflows/ci.yml`
  * Goal: Define automated pipeline triggered on `push` and `pull_request`.
* **Lab 6.2: Automated Build & Testing**
  * Script: Node.js test script execution inside GitHub Actions runner.
  * Goal: Block broken code automatically before merging.

## 4. Execution Plan
Interactive coaching session where AI sets up workflow configurations, user runs `gh` CLI commands in terminal, and AI verifies remote repository and GitHub Actions pipeline status.
