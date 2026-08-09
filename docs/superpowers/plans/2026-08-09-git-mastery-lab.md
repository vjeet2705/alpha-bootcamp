# Git Mastery Terminal Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create and run an interactive, multi-module Git training lab directly in `/Users/vjeet/AI_Projects/Alpha` to build practical muscle memory for Git CLI operations.

**Architecture:** AI Coach prepares setup scripts/files in the workspace repository and evaluates terminal actions as the user executes real `git` commands.

**Tech Stack:** Git CLI, Shell scripts, Local Markdown docs.

## Global Constraints
- Target directory: `/Users/vjeet/AI_Projects/Alpha`
- Execution mode: Real Git repository CLI execution by user.

---

### Task 1: Module 1.1 — Workspace & Staging Mastery (Git Init & Ignore Rules)

**Files:**
- Create: `.gitignore`
- Create: `app.js`, `secret.env`, `notes.txt`

**Interfaces:**
- Consumes: None
- Produces: Initialized Git repository with clean staging rules.

- [ ] **Step 1: AI Coach initializes lab workspace**
  - Run `git init` in `/Users/vjeet/AI_Projects/Alpha` if not already initialized.
  - Create dummy sample files (`app.js`, `secret.env`, `notes.txt`).

- [ ] **Step 2: Present Lab 1.1 Challenge to User**
  - Challenge: Create `.gitignore` to ignore `secret.env` and `.env` files, then stage ONLY `app.js` and `notes.txt` using `git add`.
  - Command hint: `git status`, `git add app.js notes.txt`

- [ ] **Step 3: AI Verification**
  - Run `git status` check to verify `secret.env` is ignored and target files are staged.

---

### Task 2: Module 1.2 — Commit Hygiene & Diffs

**Files:**
- Modify: `app.js`

**Interfaces:**
- Consumes: Task 1 repository
- Produces: Initial commits with inspected staged/unstaged diffs.

- [ ] **Step 1: Present Lab 1.2 Challenge to User**
  - Challenge: Commit staged files with message `"feat: initialize app and documentation"`. Then edit `app.js` to add `console.log('v1.0')`, view unstaged diff with `git diff`, stage it, and inspect staged diff with `git diff --staged`.

- [ ] **Step 2: AI Verification**
  - Inspect `git log` and `git diff` output to verify understanding of staged vs unstaged diffs.

---

### Task 3: Module 1.3 — Branching & Isolation (`git switch`)

**Files:**
- Create: `feature-login.js`

**Interfaces:**
- Consumes: Task 2 repository
- Produces: Feature branch `feature/login` with isolated commit.

- [ ] **Step 1: Present Lab 1.3 Challenge to User**
  - Challenge: Create and switch to new branch `feature/login` using `git switch -c feature/login` (or `git checkout -b feature/login`). Create `feature-login.js` and commit it. Switch back to `main` and observe files.

- [ ] **Step 2: AI Verification**
  - Check `git branch --all` and current HEAD pointer.

---

### Task 4: Module 1.4 — Fast-Forward Merging

**Files:**
- Merge: `feature/login` into `main`

**Interfaces:**
- Consumes: Task 3 feature branch
- Produces: Updated `main` branch with merged history.

- [ ] **Step 1: Present Lab 1.4 Challenge to User**
  - Challenge: Switch to `main` branch (`git switch main`) and fast-forward merge `feature/login` (`git merge feature/login`). Delete feature branch after merge (`git branch -d feature/login`).

- [ ] **Step 2: AI Verification**
  - Verify commit log on `main` and branch cleanup.

---

### Task 5: Module 2.1 — Real Merge Conflict Resolution

**Files:**
- Modify: `config.json` on both `main` and `feature/theme`

**Interfaces:**
- Consumes: Task 4 main branch
- Produces: Conflict resolution commit on `main`.

- [ ] **Step 1: AI Coach prepares conflict scenario**
  - AI creates `config.json` on `main` and commits it: `{"theme": "light", "port": 3000}`.
  - AI creates branch `feature/dark-mode` and edits `config.json` line 2 to `"dark"`.
  - AI switches to `main` and edits `config.json` line 2 to `"system"`.

- [ ] **Step 2: Present Lab 2.1 Challenge to User**
  - Challenge: Merge `feature/dark-mode` into `main`, inspect the conflict in `config.json`, manually resolve conflict to `"dark-system"`, stage `config.json`, and finalize merge commit.

- [ ] **Step 3: AI Verification**
  - Verify clean merge commit and conflict marker cleanup.

---

### Task 6: Module 2.2 — Stashing Work-in-Progress

**Files:**
- Modify: `app.js` (unstaged/uncommitted changes)

**Interfaces:**
- Consumes: Task 5 repository
- Produces: Stashed changes restored cleanly after hotfix.

- [ ] **Step 1: AI Coach prepares scenario**
  - User starts editing `app.js` mid-work. Urgent hotfix requested on `main`.

- [ ] **Step 2: Present Lab 2.2 Challenge to User**
  - Challenge: Stash dirty work using `git stash save "WIP header redesign"`, create urgent hotfix commit, then restore stashed work using `git stash pop`.

- [ ] **Step 3: AI Verification**
  - Inspect stash list (`git stash list`) and restored working tree state.

---

### Task 7: Module 2.3 & 2.4 — Rebasing vs Merging & Log Graphing

**Files:**
- Modify: `feature/analytics` vs `main`

**Interfaces:**
- Consumes: Task 6 repository
- Produces: Rebased linear history inspected via `git log --graph`.

- [ ] **Step 1: Present Lab 2.3/2.4 Challenge to User**
  - Challenge: Rebase `feature/analytics` onto updated `main` branch to achieve linear history (`git rebase main`). View visual commit graph using `git log --graph --oneline --all --decorate`.

- [ ] **Step 2: AI Verification**
  - Inspect graph topology.

---

### Task 8: Module 3 — Interactive Rebase (`rebase -i`) & Reflog Recovery

**Files:**
- Multiple commits on `feature/cleanup`

**Interfaces:**
- Consumes: Task 7 repository
- Produces: Squashed clean commit and recovered lost commit via `git reflog`.

- [ ] **Step 1: Present Lab 3 Challenge to User**
  - Challenge 1: Squash 3 messy fixup commits into 1 clean feature commit using `git rebase -i HEAD~3`.
  - Challenge 2: Use `git reflog` to recover a hard-reset commit.

- [ ] **Step 2: Final Lab Verification & Graduation**
  - Award Git Mastery badge and completion report.
