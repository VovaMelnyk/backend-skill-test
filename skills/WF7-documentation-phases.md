# Documentation — Phase Details

> **REQUIRED SUB-SKILL:** Use superpowers:using-git-worktrees for Phase 1 (if used)
> **REQUIRED SUB-SKILL:** Use superpowers:brainstorming for Phase 2
> **REQUIRED SUB-SKILL:** Use superpowers:verification-before-completion for Phase 4
> **REQUIRED SUB-SKILL:** Use superpowers:finishing-a-development-branch for Phase 5 (if branch used)

---

## Phase 1: ISOLATE (Optional)

**Use branch for:** large docs efforts (new README, full API docs, onboarding guide)
**Skip branch for:** small updates (fixing typos, updating one endpoint, adding a section)

**If using branch:**
1. Create branch: `docs/<description>`
2. Set up worktree

**If skipping branch:** work directly in current workspace

**🚦 APPROVAL GATE:**
```
✅ Branch: docs/<n> / Working directly (small update)
→ Proceed to RESEARCH?
```
**STOP. Wait for explicit approval.**

---

## Phase 2: RESEARCH

**Always activate:** `brainstorming`

**Activate by documentation type:**

| Documenting... | Also activate for analysis |
|----------------|---------------------------|
| API endpoints | `api-design-principles` + `nestjs-best-practices` |
| Database schema | `postgresql` |
| Architecture | `nestjs-best-practices` + `architecture-patterns` |
| TypeScript patterns | `advanced-typescript-patterns` |

**Steps:**

1. Clarify with developer:
   - Who is the audience? (new dev, external user, team member)
   - What format? (README, API docs, guide, ADR)
   - What scope? (whole module, single endpoint, full project)

2. Analyze relevant codebase:
   - Read source files for the area being documented
   - Extract: endpoints, parameters, types, responses, error codes
   - Note: configuration options, environment variables, dependencies

3. Propose document outline:
```markdown
## Proposed Outline: <Doc Title>
Audience: <who>
Format: <type>

### Sections:
1. <Section title> — <what it covers>
2. <Section title> — <what it covers>
3. <Section title> — <what it covers>
...
```

**🚦 APPROVAL GATE:**
```
✅ Audience: <who>
✅ Format: <type>
✅ Sections planned: N
✅ Outline:
   1. <section> — <scope>
   2. <section> — <scope>
   ...
→ Approve outline? Proceed to WRITE?
```
**STOP. Wait for explicit approval of outline.**

---

## Phase 3: WRITE

**Write section by section. Present EACH section for approval.**

**Steps per section:**

1. Write the section content
2. Include code examples where helpful
3. Present to developer for review

**🚦 SECTION GATE (repeat for each section):**
```
## Section N: <title>

<section content>

→ Approve this section? Changes needed?
```
**STOP after EACH section. Wait for approval or corrections.**

**Writing guidelines by doc type:**

### API Documentation
```markdown
## POST /api/courses

Creates a new course.

### Request
Headers: `Authorization: Bearer <token>`

Body:
​```json
{
  "title": "string (required, 3-100 chars)",
  "description": "string (optional)",
  "categoryId": "uuid (required)"
}
​```

### Response 201
​```json
{
  "id": "uuid",
  "title": "string",
  "createdAt": "ISO 8601"
}
​```

### Errors
- `400` — Validation failed (missing required fields)
- `401` — Not authenticated
- `403` — Not authorized to create courses
- `409` — Course with this title already exists
```

### README
```markdown
# Project Name

## Quick Start
1. Clone + install
2. Environment setup
3. Run dev server

## Architecture
- High-level overview
- Key directories

## Development
- Commands
- Testing
- Code style

## Deployment
- How to deploy
```

### Architecture Decision Record (ADR)
```markdown
# ADR-NNN: <Decision Title>
Date: YYYY-MM-DD
Status: Accepted / Proposed / Deprecated

## Context
What situation led to this decision

## Decision
What we decided and why

## Consequences
Positive and negative effects

## Alternatives Considered
What else we evaluated
```

After all sections approved — save complete document to appropriate location.

**🚦 COMPLETION GATE:**
```
✅ All N sections approved
✅ Document saved: <path>
→ Proceed to REVIEW?
```
**STOP. Wait for explicit approval.**

---

## Phase 4: REVIEW

**Always activate:** `verification-before-completion`

**Steps:**

1. **Verify code examples work:**
   - Extract every code snippet from the doc
   - Run each one (curl commands, code examples, shell commands)
   - Fix any that don't work

2. **Cross-check with source code:**
   - API endpoints match actual routes
   - Parameters match actual DTOs
   - Response shapes match actual entities
   - Error codes match actual error handling

3. **Readability check:**
   - Clear for target audience?
   - No assumed knowledge that isn't documented?
   - Examples are complete (not fragments)?

**🚦 APPROVAL GATE:**
```
✅ Code examples verified: N/N work
✅ Cross-checked with source: all accurate
✅ Fixed issues: <list> / None
→ Choose: [A] Merge [B] PR [C] Stop
```
**STOP. Wait for choice.**

---

## Phase 5: SHIP

**If branch was used:** activate `finishing-a-development-branch`
**If no branch:** just confirm completion.

Same options: merge / PR / stop.

**🚦 FINAL GATE:**
```
✅ Documentation shipped
✅ Method: <merge|PR|stopped|direct commit>
✅ Document: <path>
✅ Type: <API docs|README|onboarding|ADR|other>
✅ Sections: N
→ Done. Anything to adjust?
```
