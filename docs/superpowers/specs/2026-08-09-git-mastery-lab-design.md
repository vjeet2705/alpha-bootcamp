# Interactive Git Terminal Lab & AI Coaching Session — Design Document

## 1. Overview
An interactive, hands-on terminal training environment designed to guide the user from beginner Git fundamentals to intermediate-advanced Git mastery. Scenarios are prepared directly in the local workspace repository (`/Users/vjeet/AI_Projects/Alpha`), where the user executes real `git` CLI commands while the AI Coach evaluates `.git` state and provides feedback.

## 2. Target Audience & Goals
* **Target Audience**: Developer transitioning from basic usage to intermediate Git proficiency.
* **Goal**: Build muscle memory for essential Git workflows, branch strategies, conflict resolution, stashing, rebasing, and history recovery.

## 3. Curriculum & Module Architecture

### Module 1: Beginner Foundations
* **Lab 1.1: Workspace & Staging Mastery**
  * Commands: `git init`, `.gitignore`, `git status`, `git add`
  * Goal: Initialize repository, configure ignore rules, stage specific files vs all files.
* **Lab 1.2: Commit Hygiene & Diffs**
  * Commands: `git commit`, `git diff`, `git diff --staged`
  * Goal: Craft clean commit messages, inspect working directory changes vs staged index.
* **Lab 1.3: Branching & Context Switching**
  * Commands: `git branch`, `git switch` / `git checkout`
  * Goal: Create feature branches, inspect HEAD movement, keep `main` clean.
* **Lab 1.4: Fast-Forward Merging**
  * Commands: `git merge`
  * Goal: Merge non-conflicting feature branches into `main`.

### Module 2: Intermediate Core
* **Lab 2.1: Real Merge Conflict Resolution**
  * Scenario: Simulated team member commit on `main` conflicting with feature branch.
  * Commands: `git merge`, editor conflict inspection (`<<<<<<<`, `=======`, `>>>>>>>`), `git add`, `git commit`
  * Goal: Confident resolution of real code conflicts.
* **Lab 2.2: Stashing Work-in-Progress**
  * Commands: `git stash`, `git stash pop`, `git stash list`, `git stash drop`
  * Goal: Context switch cleanly without making dirty commits.
* **Lab 2.3: Rebasing vs Merging**
  * Commands: `git rebase main`
  * Goal: Maintain a linear commit history on feature branches.
* **Lab 2.4: History Inspection & Visualization**
  * Commands: `git log --graph --oneline --all --decorate`
  * Goal: Read complex commit graphs effortlessly.
* **Lab 2.5: Undoing Changes Safely**
  * Commands: `git restore`, `git reset` (soft vs hard), `git revert`
  * Goal: Understand when to unstage, reset working tree, or append a revert commit.

### Module 3: Advanced Recovery & Refinement
* **Lab 3.1: Interactive Rebase (`git rebase -i`)**
  * Commands: `squash`, `reword`, `fixup`, `drop`
  * Goal: Clean up messy local commit history prior to code review.
* **Lab 3.2: Cherry-Picking**
  * Commands: `git cherry-pick <commit-hash>`
  * Goal: Port a specific hotfix commit across branches.
* **Lab 3.3: Reflog Recovery (`git reflog`)**
  * Commands: `git reflog`, `git checkout -b <recovered>`
  * Goal: Recover deleted branches or lost commits safely.

## 4. Execution Workflow
1. **Lab Setup**: AI prepares files, branches, or initial commits in `/Users/vjeet/AI_Projects/Alpha`.
2. **User Mission Prompt**: AI presents task objective, relevant concept explanation, and hint commands.
3. **User Action**: User executes commands in their open terminal window.
4. **AI Verification**: AI inspects repository state (`git status`, `git log`, `.git` head) and provides validation or guidance.
