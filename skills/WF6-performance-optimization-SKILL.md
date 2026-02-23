---
name: performance-optimization
description: Use when application is slow, queries take too long, API response times are high, or N+1 queries are suspected in NestJS + PostgreSQL stack
---

# Performance Optimization Workflow

## Overview

7-phase pipeline with mandatory BEFORE/AFTER metrics. No optimization without measurement. Every change must show concrete improvement with numbers.

## When to Use

**Use for:**
- Slow database queries (high latency, N+1 problems)
- High API response times
- Memory or CPU issues
- Connection pool exhaustion
- User-reported slowness

**Do NOT use for:**
- Code cleanup without performance goal → `refactoring`
- Adding new features → `feature-development`
- Fixing incorrect behavior → `bugfix`

## Core Pattern

```
ISOLATE → 🚦 → PROFILE → 🚦 → PLAN → 🚦 → OPTIMIZE → 🚦 → MEASURE → 🚦 → CODE REVIEW → 🚦 → SHIP → 🚦
```

**Key difference from refactoring:** PROFILE (before) and MEASURE (after) phases with concrete metrics. No "feels faster" — only numbers.

Every 🚦 = HARD STOP. Wait for developer approval.

## Quick Reference

| Phase | Goal | Primary Skills | Gate Output |
|-------|------|----------------|-------------|
| 1. ISOLATE | Branch + worktree | `using-git-worktrees` | Branch name, baseline |
| 2. PROFILE | Measure BEFORE metrics | `postgresql` + `agent-browser` | Concrete numbers per bottleneck |
| 3. PLAN | Specific optimizations with expected impact | `writing-plans` + domain skills | Optimization tasks with targets |
| 4. OPTIMIZE | Implement with TDD | `test-driven-development` + domain skills | Changes applied, tests pass |
| 5. MEASURE | Measure AFTER metrics, compare | Same tools as PROFILE | Before/after comparison |
| 6. CODE REVIEW | Review with metrics evidence | `requesting-code-review` | Improvements documented |
| 7. SHIP | Merge / PR / stop | `finishing-a-development-branch` | Method chosen |

## Skill Activation by Bottleneck Type

| Bottleneck | Skills activated |
|------------|-----------------|
| Slow SQL queries | `postgresql` (EXPLAIN ANALYZE, indexes, materialized views) |
| N+1 queries | `postgresql` + `nestjs-best-practices` (eager loading, DataLoader) |
| API latency | `nestjs-best-practices` (caching, connection pooling) + `nodejs-backend-patterns` |
| Serialization overhead | `nestjs-best-practices` + `advanced-typescript-patterns` |

## Implementation

See performance-optimization-phases.md for detailed phase-by-phase instructions.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Optimizing without measuring first | PROFILE phase is mandatory. Numbers before any change |
| "Feels faster" without proof | MEASURE phase compares concrete metrics before/after |
| Optimizing the wrong thing | Profile identifies ACTUAL bottleneck, not assumed one |
| Premature optimization of non-bottleneck | Focus on top 1-3 bottlenecks identified in PROFILE |
| Breaking behavior while optimizing | Tests must pass throughout. Behavior doesn't change |
| Not measuring after optimization | MEASURE is mandatory. Show improvement with numbers |
