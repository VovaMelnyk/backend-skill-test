# Гайд з встановлення скілів для Backend проєкту (NestJS + PostgreSQL)

## Зміст

1. [Огляд: що ставимо](#1-огляд)
2. [Superpowers (процесний фреймворк)](#2-superpowers)
3. [wshobson/agents (backend + DB + JS/TS)](#3-wshobsonagents)
4. [Перевірка що все працює](#4-перевірка)
5. [Структура файлів після встановлення](#5-структура)

---

## 1. Огляд

### Що ставимо і звідки

| Джерело | Скіли | Метод встановлення |
|---------|-------|-------------------|
| obra/superpowers | brainstorming, using-git-worktrees, writing-plans, test-driven-development, subagent-driven-development, executing-plans, dispatching-parallel-agents, requesting-code-review, receiving-code-review, verification-before-completion, finishing-a-development-branch, systematic-debugging, writing-skills, using-superpowers | Plugin marketplace |
| wshobson/agents | **backend-development** (4): api-design-principles, architecture-patterns, microservices-patterns, event-store-design; **database-design** (1): postgresql-table-design; **javascript-typescript** (3): javascript-testing-patterns, typescript-advanced-types, modern-javascript-patterns; **other** (2): nodejs-backend-patterns, sql-optimization-patterns | `npx skills add` → symlinks в `.claude/skills/` |
| kadajett/agent-nestjs-skills | nestjs-best-practices | `npx skills add` → symlinks в `.claude/skills/` |
| Наші файли | 7 кастомних воркфлоу | Копіювання в `.claude/skills/` (project-level) |

### Передумови

- Claude Code встановлений і працює
- Node.js 18+ та npm
- Git
- Доступ до терміналу

---

## 2. Superpowers

**Що це:** Процесний фреймворк — brainstorming, планування, TDD, code review, git worktrees, debugging. Це ядро всіх наших воркфлоу.

**Скіли що входять (14):**
brainstorming, using-git-worktrees, writing-plans, executing-plans, subagent-driven-development, dispatching-parallel-agents, test-driven-development, verification-before-completion, requesting-code-review, receiving-code-review, finishing-a-development-branch, systematic-debugging, using-superpowers, writing-skills

### Встановлення

```bash
# Крок 1: Додати marketplace (одноразово)
/plugin marketplace add obra/superpowers-marketplace

# Крок 2: Встановити плагін
/plugin install superpowers@superpowers-marketplace
```

Ці команди виконуються ВСЕРЕДИНІ Claude Code (в інтерактивній сесії).

### Перевірка

```bash
# В Claude Code перевірити що команди доступні
/help
# Повинні з'явитись:
#   /superpowers:brainstorm
#   /superpowers:write-plan
#   /superpowers:execute-plan
```

### Оновлення

```bash
/plugin update superpowers
```

---

## 3. wshobson/agents

**Що це:** Domain-specific скіли для backend розробки, бази даних та JavaScript/TypeScript патернів.

**Скіли що входять (10):**

| Плагін | Скіли |
|--------|-------|
| backend-development (4) | api-design-principles, architecture-patterns, microservices-patterns, event-store-design |
| database-design (1) | postgresql-table-design |
| javascript-typescript (3) | javascript-testing-patterns, modern-javascript-patterns, typescript-advanced-types |
| other (2) | nodejs-backend-patterns, sql-optimization-patterns |

### Встановлення (project-scope — копіювання SKILL.md)

Ці скіли встановлюються на рівні проєкту шляхом копіювання SKILL.md файлів з репозиторію wshobson/agents в `.claude/skills/`:

```bash
# В терміналі (НЕ в Claude Code)
npx skills add https://github.com/wshobson/agents --skill postgresql-table-design
npx skills add https://github.com/wshobson/agents --skill api-design-principles
npx skills add https://github.com/wshobson/agents --skill nodejs-backend-patterns
npx skills add https://github.com/wshobson/agents --skill architecture-patterns
npx skills add https://github.com/wshobson/agents --skill sql-optimization-patterns
npx skills add https://github.com/wshobson/agents --skill microservices-patterns
npx skills add https://github.com/wshobson/agents --skill event-store-design

# JS/TS скіли
npx skills add https://github.com/wshobson/agents --skill javascript-testing-patterns
npx skills add https://github.com/wshobson/agents --skill modern-javascript-patterns
npx skills add https://github.com/wshobson/agents --skill typescript-advanced-types

# NestJS (з іншого репо)
npx skills add https://github.com/kadajett/agent-nestjs-skills --skill nestjs-best-practices
```

---

### Встановлення кастомних воркфлоу

Кастомні скіли розміщуються безпосередньо в `.claude/skills/` проєкту (project-level):

```bash
# В корені проєкту
mkdir -p .claude/skills/{feature-development,bugfix,refactoring,db-migration,code-review-pr,performance-optimization,documentation}

# Скопіювати файли з skills/ директорії
cp skills/WF1-feature-development-SKILL.md .claude/skills/feature-development/SKILL.md
cp skills/WF1-feature-development-phases.md .claude/skills/feature-development/feature-development-phases.md

cp skills/WF2-bugfix-SKILL.md .claude/skills/bugfix/SKILL.md
cp skills/WF2-bugfix-phases.md .claude/skills/bugfix/bugfix-phases.md

cp skills/WF3-refactoring-SKILL.md .claude/skills/refactoring/SKILL.md
cp skills/WF3-refactoring-phases.md .claude/skills/refactoring/refactoring-phases.md

cp skills/WF4-db-migration-SKILL.md .claude/skills/db-migration/SKILL.md
cp skills/WF4-db-migration-phases.md .claude/skills/db-migration/db-migration-phases.md

cp skills/WF5-code-review-pr-SKILL.md .claude/skills/code-review-pr/SKILL.md
cp skills/WF5-code-review-pr-phases.md .claude/skills/code-review-pr/code-review-pr-phases.md

cp skills/WF6-performance-optimization-SKILL.md .claude/skills/performance-optimization/SKILL.md
cp skills/WF6-performance-optimization-phases.md .claude/skills/performance-optimization/performance-optimization-phases.md

cp skills/WF7-documentation-SKILL.md .claude/skills/documentation/SKILL.md
cp skills/WF7-documentation-phases.md .claude/skills/documentation/documentation-phases.md
```

### Створення symlinks для зовнішніх скілів

Всі 11 зовнішніх скілів з `.agents/skills/` підключаються через symbolic links (створюються автоматично при `npx skills add`):

```bash
cd .claude/skills/
ln -s ../../.agents/skills/api-design-principles api-design-principles
ln -s ../../.agents/skills/architecture-patterns architecture-patterns
ln -s ../../.agents/skills/event-store-design event-store-design
ln -s ../../.agents/skills/javascript-testing-patterns javascript-testing-patterns
ln -s ../../.agents/skills/microservices-patterns microservices-patterns
ln -s ../../.agents/skills/modern-javascript-patterns modern-javascript-patterns
ln -s ../../.agents/skills/nestjs-best-practices nestjs-best-practices
ln -s ../../.agents/skills/nodejs-backend-patterns nodejs-backend-patterns
ln -s ../../.agents/skills/postgresql-table-design postgresql-table-design
ln -s ../../.agents/skills/sql-optimization-patterns sql-optimization-patterns
ln -s ../../.agents/skills/typescript-advanced-types typescript-advanced-types
```


---

## 4. Перевірка що все працює

### Повний чек-лист

Запустіть нову сесію Claude Code і виконайте:

```
List all available skills
```
Project-Specific Skills                                                                                                                  
   
  ┌─────────────────────────────┬──────────────────────────────────────────────────────────────────────────────────┐                       
  │            Skill            │                                   Description                                    │                     
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ postgresql-table-design     │ Design PostgreSQL schemas with best practices, data types, indexing, constraints │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ documentation               │ Write/update API docs, READMEs, onboarding guides, architecture decision records │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ api-design-principles       │ REST and GraphQL API design principles                                           │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ architecture-patterns       │ Clean Architecture, Hexagonal Architecture, DDD patterns                         │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ javascript-testing-patterns │ Testing with Jest, Vitest, Testing Library — unit, integration, e2e              │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ db-migration                │ Database schema changes — indexes, renaming, normalizing, partitioning           │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ typescript-advanced-types   │ Generics, conditional types, mapped types, template literals                     │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ event-store-design          │ Event sourcing infrastructure and persistence patterns                           │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ microservices-patterns      │ Service boundaries, event-driven communication, resilience                       │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ sql-optimization-patterns   │ Query optimization, indexing strategies, EXPLAIN analysis                        │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ modern-javascript-patterns  │ ES6+ features, async/await, functional programming patterns                      │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ code-review-pr              │ Review pull requests with structured feedback                                    │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ refactoring                 │ Restructure code without changing behavior — tech debt, cleanup                  │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ bugfix                      │ Fix bugs, failing tests, unexpected behavior                                     │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ performance-optimization    │ Slow queries, API response times, N+1 queries                                    │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ nestjs-best-practices       │ NestJS architecture patterns for production-ready apps                           │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ nodejs-backend-patterns     │ Node.js backend services with Express/Fastify                                    │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ feature-development         │ Implement new functionality across multiple layers                               │
  ├─────────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
  │ keybindings-help            │ Customize keyboard shortcuts and keybindings                                     │
  └─────────────────────────────┴──────────────────────────────────────────────────────────────────────────────────┘

  Superpowers Skills

  ┌────────────────────────────────────────────┬────────────────────────────────────────────────────────────────┐
  │                   Skill                    │                          Description                           │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:using-superpowers              │ Introduction to finding and using skills                       │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:brainstorming                  │ Explore intent, requirements, and design before implementation │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:writing-plans                  │ Plan multi-step tasks before coding                            │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:executing-plans                │ Execute implementation plans with review checkpoints           │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:test-driven-development        │ TDD — write tests before implementation                        │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:systematic-debugging           │ Debug bugs and failures methodically                           │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:dispatching-parallel-agents    │ Run 2+ independent tasks in parallel                           │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:subagent-driven-development    │ Execute plans with independent tasks via subagents             │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:using-git-worktrees            │ Isolated feature work in git worktrees                         │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:finishing-a-development-branch │ Merge, PR, or cleanup after implementation                     │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:requesting-code-review         │ Verify work meets requirements before merging                  │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:receiving-code-review          │ Handle code review feedback with technical rigor               │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:verification-before-completion │ Run verification before claiming work is done                  │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:writing-skills                 │ Create or edit skills                                          │
  ├────────────────────────────────────────────┼────────────────────────────────────────────────────────────────┤
  │ superpowers:code-reviewer                  │ Review completed work against plan and standards               │
  └────────────────────────────────────────────┴────────────────────────────────────────────────────────────────┘

  Total: 34 skills (19 project-specific + 15 superpowers)


## 5. Структура файлів після встановлення

```
<project-root>/
├── skills/                                    # Вихідні файли воркфлоу (WF originals)
│   ├── WF1-feature-development-SKILL.md
│   ├── WF1-feature-development-phases.md
│   ├── WF2-bugfix-SKILL.md
│   ├── WF2-bugfix-phases.md
│   ├── WF3-refactoring-SKILL.md
│   ├── WF3-refactoring-phases.md
│   ├── WF4-db-migration-SKILL.md
│   ├── WF4-db-migration-phases.md
│   ├── WF5-code-review-pr-SKILL.md
│   ├── WF5-code-review-pr-phases.md
│   ├── WF6-performance-optimization-SKILL.md
│   ├── WF6-performance-optimization-phases.md
│   ├── WF7-documentation-SKILL.md
│   └── WF7-documentation-phases.md
├── skills-lock.json                           # Lock-файл встановлених скілів
├── .agents/
│   └── skills/                                # Канонічні пакети спільних скілів (11)
│       ├── api-design-principles/
│       ├── architecture-patterns/
│       ├── event-store-design/
│       ├── javascript-testing-patterns/
│       ├── microservices-patterns/
│       ├── modern-javascript-patterns/
│       ├── nestjs-best-practices/
│       ├── nodejs-backend-patterns/
│       ├── postgresql-table-design/
│       ├── sql-optimization-patterns/
│       └── typescript-advanced-types/
├── .claude/
│   └── skills/                                # Те, що читає Claude Code (18 items)
│       │   # Symlinks на зовнішні скіли (11)
│       ├── api-design-principles → ../../.agents/skills/api-design-principles
│       ├── architecture-patterns → ../../.agents/skills/architecture-patterns
│       ├── event-store-design → ../../.agents/skills/event-store-design
│       ├── javascript-testing-patterns → ../../.agents/skills/javascript-testing-patterns
│       ├── microservices-patterns → ../../.agents/skills/microservices-patterns
│       ├── modern-javascript-patterns → ../../.agents/skills/modern-javascript-patterns
│       ├── nestjs-best-practices → ../../.agents/skills/nestjs-best-practices
│       ├── nodejs-backend-patterns → ../../.agents/skills/nodejs-backend-patterns
│       ├── postgresql-table-design → ../../.agents/skills/postgresql-table-design
│       ├── sql-optimization-patterns → ../../.agents/skills/sql-optimization-patterns
│       ├── typescript-advanced-types → ../../.agents/skills/typescript-advanced-types
│       │
│       │   # Наші кастомні воркфлоу (7)
│       ├── bugfix/
│       │   ├── SKILL.md
│       │   └── bugfix-phases.md
│       ├── code-review-pr/
│       │   ├── SKILL.md
│       │   └── code-review-pr-phases.md
│       ├── db-migration/
│       │   ├── SKILL.md
│       │   └── db-migration-phases.md
│       ├── documentation/
│       │   ├── SKILL.md
│       │   └── documentation-phases.md
│       ├── feature-development/
│       │   ├── SKILL.md
│       │   └── feature-development-phases.md
│       ├── performance-optimization/
│       │   ├── SKILL.md
│       │   └── performance-optimization-phases.md
│       └── refactoring/
│           ├── SKILL.md
│           └── refactoring-phases.md
└── installation-guide.md
```