# Feature Development — Phase Details

> **REQUIRED SUB-SKILL:** Use superpowers:using-git-worktrees for Phase 1
> **REQUIRED SUB-SKILL:** Use superpowers:brainstorming for Phase 2
> **REQUIRED SUB-SKILL:** Use superpowers:writing-plans for Phase 3
> **REQUIRED SUB-SKILL:** Use superpowers:test-driven-development for Phase 4
> **REQUIRED SUB-SKILL:** Use superpowers:requesting-code-review for Phase 5
> **REQUIRED SUB-SKILL:** Use superpowers:verification-before-completion for Phase 6
> **REQUIRED SUB-SKILL:** Use superpowers:finishing-a-development-branch for Phase 7

---

## Phase 1: ISOLATE

**Goal:** Isolated workspace on a dedicated feature branch.

**Steps:**
1. Create branch from `main`: `feature/<short-description>`
2. Set up git worktree for isolated development
3. Run existing tests — all must pass before any work
4. If tests fail on clean checkout — STOP and report immediately

**🚦 APPROVAL GATE:**
```
✅ Branch created: feature/<name>
✅ Worktree ready: /path/to/worktree
✅ Baseline tests: XX passed, 0 failed
→ Proceed to DESIGN?
```
**STOP. Wait for explicit approval.**

---

## Phase 2: DESIGN

**Goal:** Deep understanding of the requirement, explored approaches, approved design document.

**Always activate:** `brainstorming`

**Conditional activation:**

| Task involves...     | Also activate                                          |
| -------------------- | ------------------------------------------------------ |
| API endpoints        | `api-design-principles`                                |
| Backend logic        | `nestjs-best-practices`                                |
| Database changes     | `postgresql`                                           |

**Steps:**
1. Read relevant codebase to understand current architecture
2. Ask clarifying questions — ONE at a time, wait for answer
3. Do NOT assume requirements — ask until fully understood
4. Propose 2-3 approaches with trade-offs
5. After developer picks approach — write design in 200-300 word sections
6. Present EACH section for approval before writing the next

**Design document template:**
```markdown
# Design: <Feature Name>
Date: YYYY-MM-DD
Branch: feature/<name>

## Problem
What we're solving and why

## Approach
Chosen approach with rationale

## Architecture
- Modules, services, controllers
- Database: tables, relations, migrations (Prisma)

## API Contract
Endpoints, request/response shapes

## Out of Scope
What we explicitly are NOT doing
```

Save to: `docs/designs/YYYY-MM-DD-<feature-name>.md` on feature branch.

**🚦 APPROVAL GATE:**
```
✅ Design saved: docs/designs/YYYY-MM-DD-<feature-name>.md
✅ Approach: <1-sentence summary>
✅ Scope: N endpoints, N services, N migrations
→ Proceed to PLAN?
```
**STOP. Wait for explicit approval.**

---

## Phase 3: PLAN

**Goal:** Atomic tasks a junior dev could follow with zero project context.

**Always activate:** `writing-plans`

**Conditional influence on task breakdown:**

| Design includes...    | Skill influences                                      |
| --------------------- | ----------------------------------------------------- |
| NestJS modules        | `nestjs-best-practices` → module → service → controller → DTO → guard |
| Database changes      | `postgresql` → migrations with indexes + constraints first |
| TypeScript interfaces | `advanced-typescript-patterns` → proper generics      |
| Middleware / pipes    | `nodejs-backend-patterns` → error handling patterns   |

**Each task MUST have:**
1. Clear title
2. Exact file paths to create or modify
3. Complete working code (not pseudocode)
4. Verification command (test, curl)
5. Estimated time: 2-5 minutes
6. Dependencies: which tasks must complete first

**Task ordering:**
1. Database migrations / Prisma schema (foundation)
2. TypeScript types/interfaces (contracts)
3. Backend services and controllers (API)
4. Integration tests (verification)

Save to: `docs/plans/YYYY-MM-DD-<feature-name>-plan.md` on feature branch.

**🚦 APPROVAL GATE:**
```
✅ Plan saved: docs/plans/YYYY-MM-DD-<feature-name>-plan.md
✅ Total tasks: N
✅ Estimated time: ~N minutes
✅ Task list:
   1. <task title> (~X min)
   2. <task title> (~X min)
   ...
→ Choose execution mode:
   [A] subagent-driven-development (autonomous, fresh agent per task — best for 5+ tasks)
   [B] executing-plans (batched with checkpoints — best for 3-5 tasks)
   [C] dispatching-parallel-agents (parallel — best for independent tasks)
```
**STOP. Wait for approval AND execution mode choice.**

---

## Phase 4: BUILD

**Goal:** Execute plan task by task with TDD.

**Always activate:** `test-driven-development`

**Choose one (developer's choice from Phase 3):**
- `subagent-driven-development`
- `executing-plans`
- `dispatching-parallel-agents`

**Domain skills auto-activate per task — see Skill Activation table in SKILL.md.**

**TDD cycle for EVERY task:**
```
1. RED    — Write failing test for expected behavior
2. GREEN  — Write minimum code to pass
3. REFACTOR — Clean up, tests stay green
4. COMMIT — Descriptive message
```

**Subagent mode:**
- Fresh subagent per task (no context leakage)
- Each follows TDD independently
- After completion: Stage 1 review (matches spec?) → Stage 2 review (code quality via domain skills)
- Review fails → fix before next task

**🚦 APPROVAL GATE:**
```
✅ Build complete
✅ Tasks: N/N done
✅ Tests: XX passed, 0 failed
✅ New tests written: XX
✅ Files changed:
   - path/to/file1.ts (new)
   - path/to/file2.ts (modified)
   ...
→ Proceed to CODE REVIEW?
```
**STOP. Wait for explicit approval.**

---

## Phase 5: CODE REVIEW

**Goal:** Systematic audit against domain best practices.

**Always activate:** `requesting-code-review`

**Steps:**

1. Generate review summary:
```markdown
## Code Review Summary
### Changes: N files, +N/-N lines
### Architecture Decisions
- <decision and rationale>
### Test Coverage: N new, N modified, all passing ✅/❌
### Risk Areas
- <area>: <why risky>
```

2. Domain audits:

| Audited area                  | Skill                         |
|-------------------------------|-------------------------------|
| NestJS architecture, DI       | `nestjs-best-practices`       |
| API structure, naming         | `api-design-principles`       |
| DB queries, indexes, N+1      | `postgresql`                  |
| Type safety                   | `advanced-typescript-patterns` |

3. Categorize: **Critical** / **Major** / **Minor** / **Nit**
4. Fix Critical + Major automatically with TDD (test for issue → fix)
5. Present Minor + Nit to developer for decision

**If developer gives feedback:** activate `receiving-code-review`
- Analyze each comment (don't blindly agree)
- Valid → fix with TDD
- Disputed → argue position, wait for decision

**🚦 APPROVAL GATE:**
```
✅ Code review complete
✅ Critical: 0 (fixed N)
✅ Major: 0 (fixed N)
⚠️  Minor: N — <list>
💡 Nit: N — <list>
→ Fix minors? Skip nits? Proceed to VERIFY?
```
**STOP. Wait for decisions on each category.**

---

## Phase 6: VERIFY

**Goal:** Comprehensive verification with REAL output. No false claims.

**Always activate:** `verification-before-completion`

**Steps:**

1. **Unit tests** — show real terminal output:
```
$ npm test
PASS src/modules/courses/courses.service.spec.ts (4 tests)
PASS src/modules/courses/courses.controller.spec.ts (6 tests)
...
Tests: 47 passed, 0 failed
```

2. **E2E** (if API changes) — `agent-browser` or curl:
```bash
curl -X POST http://localhost:3001/api/<endpoint> -H "Content-Type: application/json" -d '{"key": "value"}'
# Verify response status and body
```

3. **Compile report:**
```
Unit tests:     ✅ 47/47 passed
E2E tests:      ✅ 3/3 passed (or N/A)
Type checking:  ✅ no errors
Lint:           ✅ no errors
```

**🚦 APPROVAL GATE:**
```
✅ Verification passed
✅ <full report above>
→ Choose:
   [A] Merge to main locally
   [B] Create GitHub PR
   [C] Stop — I'll handle the rest
```
**STOP. Wait for choice.**

---

## Phase 7: SHIP

**Goal:** Deliver based on developer's choice.

**Always activate:** `finishing-a-development-branch`

**Option A — Merge locally:**
1. Switch to `main`
2. Merge with `--no-ff`
3. Delete feature branch + worktree
4. Push to remote

**Option B — Create GitHub PR:**
1. Push feature branch
2. Create PR: title, description (link to design), test results, labels
3. Do NOT merge — developer handles PR review

**Option C — Stop:**
1. Leave everything on feature branch
2. List what was done and file locations

**🚦 FINAL GATE:**
```
✅ Feature shipped
✅ Method: <merge|PR|stopped>
✅ Branch: feature/<name>
✅ Design: docs/designs/YYYY-MM-DD-<feature-name>.md
✅ Plan: docs/plans/YYYY-MM-DD-<feature-name>-plan.md
→ Done. Anything to adjust?
```
