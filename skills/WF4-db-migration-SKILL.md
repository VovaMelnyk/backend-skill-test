---
name: db-migration
description: Use when changing database schema without new application functionality — adding indexes, renaming columns, normalizing tables, partitioning, or modifying constraints in PostgreSQL
---

# Database Migration Workflow

## Overview

6-phase pipeline for safe database schema changes. Every migration must be reversible (UP + DOWN tested). Focus on data safety and zero-downtime compatibility.

## When to Use

**Use for:**
- Adding/removing indexes
- Renaming columns or tables
- Adding/modifying constraints
- Table normalization or denormalization
- Partitioning
- Column type changes
- Adding columns with defaults

**Do NOT use for:**
- New tables + API for a feature → `feature-development`
- Fixing broken query → `bugfix`
- Query performance without schema change → `performance-optimization`

## Core Pattern

```
ISOLATE → 🚦 → DESIGN → 🚦 → IMPLEMENT → 🚦 → TEST UP+DOWN → 🚦 → CODE REVIEW → 🚦 → SHIP → 🚦
```

Every 🚦 = HARD STOP. Wait for developer approval.

## Quick Reference

| Phase | Goal | Primary Skills | Gate Output |
|-------|------|----------------|-------------|
| 1. ISOLATE | Branch + worktree | `using-git-worktrees` | Branch name, baseline |
| 2. DESIGN | Schema change plan + risk analysis | `brainstorming` + `postgresql` + `nestjs-best-practices` | Change description, impact, reversibility |
| 3. IMPLEMENT | Write migration UP + DOWN + entity updates | `postgresql` + `advanced-typescript-patterns` | Migration files, entity changes |
| 4. TEST | Run UP, verify, run DOWN, verify, run UP again | `postgresql` + `verification-before-completion` | UP/DOWN both work, all tests pass |
| 5. CODE REVIEW | Data safety audit | `requesting-code-review` + `postgresql` | Reversibility confirmed |
| 6. SHIP | Merge / PR / stop | `finishing-a-development-branch` | Method chosen |

## Implementation

See db-migration-phases.md for detailed phase-by-phase instructions.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Migration without DOWN (rollback) | Every migration MUST have working DOWN |
| Not testing DOWN migration | Run UP → verify → DOWN → verify → UP again |
| Destructive column rename (data loss) | Add new column → copy data → drop old column (3-step) |
| Adding NOT NULL without default | Add with default first, backfill, then optionally remove default |
| Missing index on foreign key | `postgresql` skill checks for missing FK indexes |
| Not updating TypeScript entities | Entity types must match new schema exactly |
