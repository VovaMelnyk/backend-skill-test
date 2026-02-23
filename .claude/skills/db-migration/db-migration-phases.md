# Database Migration — Phase Details

> **REQUIRED SUB-SKILL:** Use superpowers:using-git-worktrees for Phase 1
> **REQUIRED SUB-SKILL:** Use superpowers:brainstorming for Phase 2
> **REQUIRED SUB-SKILL:** Use superpowers:verification-before-completion for Phase 4
> **REQUIRED SUB-SKILL:** Use superpowers:requesting-code-review for Phase 5
> **REQUIRED SUB-SKILL:** Use superpowers:finishing-a-development-branch for Phase 6

---

## Phase 1: ISOLATE

**Steps:**
1. Create branch: `db/<migration-description>`
2. Set up worktree
3. Run all tests — record baseline

**🚦 APPROVAL GATE:**
```
✅ Branch: db/<n>
✅ Baseline tests: XX passed, 0 failed
→ Proceed to DESIGN?
```
**STOP. Wait for explicit approval.**

---

## Phase 2: DESIGN

**Always activate:** `brainstorming` + `postgresql`

**Conditional:** `nestjs-best-practices` (if entities/repositories affected)

**Steps:**

1. Analyze current schema — show relevant tables, columns, indexes, constraints
2. Describe proposed change with rationale
3. Impact analysis:
   - Which tables are affected?
   - Which application entities need updating?
   - Which queries might be affected?
   - Estimated data volume impact
4. Reversibility plan:
   - Can DOWN migration restore exact previous state?
   - Is data loss possible? If yes — what data and is it acceptable?
5. Zero-downtime check:
   - Can migration run while app is serving traffic?
   - Lock duration estimate for large tables
   - Need for multi-step migration? (add column → backfill → rename → drop)

**🚦 APPROVAL GATE:**
```
✅ Current schema: <relevant tables shown>
✅ Proposed change: <description>
✅ Tables affected: N
✅ Entities to update: <list>
✅ Reversible: yes / yes with data considerations
✅ Zero-downtime compatible: yes / needs multi-step approach
✅ Data loss risk: none / <description of acceptable loss>
→ Approve migration design? Proceed to IMPLEMENT?
```
**STOP. Wait for explicit approval.**

---

## Phase 3: IMPLEMENT

**Always activate:** `postgresql` + `advanced-typescript-patterns`

**Conditional:** `nestjs-best-practices` (entity/repository updates)

**Steps:**

1. Write migration file with UP:
   - Use `postgresql` skill for correct syntax, types, indexes
   - Add concurrent index creation for large tables (`CREATE INDEX CONCURRENTLY`)
   - Include `EXPLAIN ANALYZE` comments for complex changes

2. Write migration DOWN:
   - Must restore previous state exactly
   - If column removed in UP — recreate with correct type + default in DOWN
   - If data transformed — include reverse transformation

3. Update TypeScript entities:
   - Entity types must match new schema
   - Update DTOs if needed
   - Update repository methods if query patterns change

4. Update seed/fixture data if affected

**🚦 APPROVAL GATE:**
```
✅ Migration file: <path>
✅ UP migration: <what it does>
✅ DOWN migration: <what it reverses>
✅ Entities updated: <list of files>
✅ Seed data updated: yes / not affected
→ Proceed to TEST?
```
**STOP. Wait for explicit approval.**

---

## Phase 4: TEST UP+DOWN

**Always activate:** `postgresql` + `verification-before-completion`

**This is the critical phase. Run the full UP → DOWN → UP cycle.**

**Steps:**

1. Run migration UP:
```
$ npm run migration:run
Migration <name> has been executed successfully
```

2. Verify UP worked:
   - Check schema matches expected state
   - Run `EXPLAIN ANALYZE` on affected queries
   - Verify seed data is correct
   - Run all application tests

3. Run migration DOWN (rollback):
```
$ npm run migration:revert
Migration <name> has been reverted
```

4. Verify DOWN worked:
   - Schema matches state BEFORE migration
   - All tests still pass
   - Data integrity preserved

5. Run migration UP again:
   - Proves migration is idempotent and reliable

6. Run full test suite on final state — show real output:
```
$ npm test
Tests: XX passed, 0 failed
```

**🚦 APPROVAL GATE:**
```
✅ UP executed: success
✅ Schema after UP: correct
✅ Tests after UP: XX passed, 0 failed
✅ DOWN executed: success (rollback works)
✅ Schema after DOWN: matches original
✅ Tests after DOWN: XX passed, 0 failed
✅ Second UP: success (idempotent)
✅ Final tests: XX passed, 0 failed
→ Proceed to CODE REVIEW?
```
**STOP. Wait for explicit approval.**

---

## Phase 5: CODE REVIEW

**Always activate:** `requesting-code-review` + `postgresql`

**Conditional:** `nestjs-best-practices` (if entities changed)

**Review focus:**
```markdown
## Migration Review

### Change: <description>
### Files
- <migration file> — UP + DOWN
- <entity files> — type updates
- <seed files> — if affected

### Safety Checklist
- [ ] DOWN migration tested and works
- [ ] No data loss (or acceptable loss documented)
- [ ] Zero-downtime compatible
- [ ] Indexes on foreign keys
- [ ] Correct column types and defaults
- [ ] EXPLAIN ANALYZE shows acceptable performance
- [ ] Entity types match schema

### Risk Areas
- <any concerns>
```

**If developer gives feedback:** activate `receiving-code-review`

**🚦 APPROVAL GATE:**
```
✅ Review complete
✅ Safety checklist: all passed
✅ No concerns / <resolved concerns>
→ Choose: [A] Merge [B] PR [C] Stop
```
**STOP. Wait for choice.**

---

## Phase 6: SHIP

**Always activate:** `finishing-a-development-branch`

Same options: merge / PR / stop.

**🚦 FINAL GATE:**
```
✅ Migration shipped
✅ Method: <merge|PR|stopped>
✅ Branch: db/<n>
✅ Change: <1-sentence>
✅ Reversible: confirmed (UP + DOWN tested)
→ Done. Anything to adjust?
```
