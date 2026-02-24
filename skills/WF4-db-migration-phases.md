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

1. Analyze current schema — review `prisma/schema.prisma` and `prisma/migrations/` history; show relevant tables, columns, indexes, constraints
2. Describe proposed change with rationale
3. Impact analysis:
   - Which tables are affected?
   - Which application entities need updating?
   - Which queries might be affected?
   - Estimated data volume impact
4. Reversibility plan:
   - Can a reversal migration restore exact previous state? (Prisma has no auto-generated DOWN)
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

1. Modify `prisma/schema.prisma` (declarative approach):
   - Use `postgresql` skill for correct types, indexes, constraints
   - Run `npm run prisma:migrate:dev -- --name <migration-name>` — Prisma generates the SQL migration automatically
   - Review the generated SQL in `prisma/migrations/<timestamp>_<name>/migration.sql`

2. Edit generated SQL if needed (manual adjustments):
   - Add `CREATE INDEX CONCURRENTLY` for large tables (remove from Prisma's default `CREATE INDEX`)
   - Add `EXPLAIN ANALYZE` comments for complex changes
   - Add data backfill or transformation statements

3. Reversibility (no automatic DOWN migration):
   - Prisma does **not** generate DOWN migrations
   - For reversibility: create a **new** migration that undoes the change (e.g., drop the added column, restore the renamed column)
   - Optionally keep a manual `rollback.sql` alongside the migration for emergency use
   - `npm run prisma:migrate reset` drops and recreates the entire database — use only in dev

4. Update application code:
   - Run `npm run prisma:generate` to regenerate the Prisma Client types (happens automatically with `migrate dev`)
   - Update DTOs if field names or types changed
   - Update service methods if query patterns change

5. Update seed/fixture data if affected

**🚦 APPROVAL GATE:**
```
✅ Schema updated: prisma/schema.prisma
✅ Migration file: prisma/migrations/<timestamp>_<name>/migration.sql
✅ Migration: <what it does>
✅ Reversibility: <new migration planned / manual rollback.sql / not needed>
✅ Prisma Client regenerated: yes
✅ Seed data updated: yes / not affected
→ Proceed to TEST?
```
**STOP. Wait for explicit approval.**

---

## Phase 4: TEST UP+DOWN

**Always activate:** `postgresql` + `verification-before-completion`

**This is the critical phase. Verify the migration applies cleanly and the app works.**

> **Note:** Prisma has no single-step rollback. The test cycle is: apply → verify → reset → re-apply.

**Steps:**

1. Apply migration:
```
$ npm run prisma:migrate:dev -- --name <migration-name>
Migration <name> applied successfully
```

2. Verify migration worked:
   - Check schema matches expected state (`npx prisma db pull` to compare, or use `npm run prisma:studio`)
   - Run `EXPLAIN ANALYZE` on affected queries
   - Verify seed data is correct
   - Run all application tests

3. Test rollback (reset + re-apply all previous migrations):
```
$ npm run prisma:migrate reset
# This drops the database and re-applies all migrations from scratch
```
   - If you need to test without the new migration: move/rename the latest migration folder, then reset
   - Alternative: write and apply a manual reversal migration

4. Verify rollback worked:
   - Schema matches state BEFORE migration
   - All tests still pass
   - Data integrity preserved

5. Re-apply the migration:
```
$ npm run prisma:migrate:dev
```
   - Proves migration applies cleanly from a fresh state

6. Run full test suite on final state — show real output:
```
$ npm test
Tests: XX passed, 0 failed
```

**🚦 APPROVAL GATE:**
```
✅ Migration applied: success
✅ Schema after migration: correct
✅ Tests after migration: XX passed, 0 failed
✅ Reset executed: success (clean re-apply of all migrations)
✅ Schema after reset: matches expected state
✅ Tests after reset: XX passed, 0 failed
✅ Re-apply: success (migration applies cleanly)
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
- prisma/schema.prisma — schema changes
- prisma/migrations/<timestamp>_<name>/migration.sql — generated SQL
- <service/DTO files> — type/query updates
- <seed files> — if affected

### Safety Checklist
- [ ] Migration applies cleanly from fresh state (reset + re-apply)
- [ ] Reversibility plan documented (new migration or manual rollback SQL)
- [ ] No data loss (or acceptable loss documented)
- [ ] Zero-downtime compatible
- [ ] Indexes on foreign keys
- [ ] Correct column types and defaults
- [ ] EXPLAIN ANALYZE shows acceptable performance
- [ ] Prisma schema matches generated migration SQL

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
✅ Reversible: confirmed (reset + re-apply tested)
→ Done. Anything to adjust?
```
