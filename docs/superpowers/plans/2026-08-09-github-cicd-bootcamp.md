# GitHub CLI & CI/CD Mastery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Master GitHub CLI (`gh`), remote repository operations, Pull Request creation/reviews, and automated CI/CD pipelines via GitHub Actions.

**Architecture:** AI Coach guides user through `gh` CLI commands, sets up `.github/workflows/ci.yml`, and verifies GitHub repository status.

**Tech Stack:** GitHub CLI (`gh`), Git, GitHub Actions (YAML), Node.js.

## Global Constraints
- Target directory: `/Users/vjeet/AI_Projects/Alpha`
- Execution mode: Real CLI execution in user's terminal window.

---

### Task 1: Module 4.1 — GitHub CLI Setup & Authentication

**Files:**
- None (CLI installation)

**Interfaces:**
- Consumes: Homebrew
- Produces: Authenticated `gh` session.

- [ ] **Step 1: User installs `gh` via Homebrew**
  - Command: `brew install gh`

- [ ] **Step 2: User authenticates with GitHub**
  - Command: `gh auth login`

- [ ] **Step 3: Verification**
  - Check `gh auth status` output.

---

### Task 2: Module 4.2 & 4.3 — Remote Repo Creation & Pushing

**Files:**
- Modify: `.git/config` (remote added automatically by `gh`)

**Interfaces:**
- Consumes: Task 1 authenticated session
- Produces: GitHub remote repository linked to `/Users/vjeet/AI_Projects/Alpha`.

- [ ] **Step 1: Create Remote Repository**
  - Command: `gh repo create Alpha --public --source=. --remote=origin --push`

- [ ] **Step 2: Verification**
  - Run `git remote -v` to confirm `origin` points to GitHub.

---

### Task 3: Module 5 — Pull Request Workflow (`gh pr`)

**Files:**
- Create: `settings.js`

**Interfaces:**
- Consumes: Task 2 remote repo
- Produces: Opened and merged PR on GitHub via CLI.

- [ ] **Step 1: Create Feature Branch & Code**
  - Commands: `git switch -c feature/settings`, `echo "module.exports = { theme: 'dark' };" > settings.js`, `git add settings.js`, `git commit -m "feat: add settings module"`, `git push -u origin feature/settings`

- [ ] **Step 2: Open Pull Request via CLI**
  - Command: `gh pr create --title "feat: add user settings module" --body "Implements user theme preferences."`

- [ ] **Step 3: Merge PR via CLI**
  - Command: `gh pr merge --squash --delete-branch`

---

### Task 4: Module 6 — GitHub Actions Automated CI/CD Pipeline

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `package.json`, `test.js`

**Interfaces:**
- Consumes: Task 3 repository
- Produces: Automated test pipeline running on GitHub Actions.

- [ ] **Step 1: Create Test Script & CI Workflow**
  - Create `.github/workflows/ci.yml` with Node test runner pipeline.

- [ ] **Step 2: Push Workflow & Trigger CI Check**
  - Command: `git push origin main`, `gh run list`

- [ ] **Step 3: Final Graduation Verification**
  - Inspect GitHub Actions run results.
