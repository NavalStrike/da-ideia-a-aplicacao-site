# 🚀 How professional teams do it

How the work is done in a company: environments, migrations, automated tests, CI/CD and maintenance. They are bonus material: you can finish the book without them. The numbering (7.8, 10.7…) is the book's.

[← Back to the start](./)

## How Much It Costs to Run a Real App 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

Launching is cheap. But what happens to the bill when users arrive? Bryan did the sums for a version of the boutique app with an extra: an **AI assistant** that suggests outfits.

### The assumptions (always write down yours)

For each active user, per month:

- 4 visits, with about 100 requests to the server in total;
- 30 analytics events;
- 3 emails (sign-in and confirmations);
- 5 questions to the AI assistant, each with about 1,500 input tokens and 300 output tokens.

With these numbers, each question to the AI costs about **0.0003 USD** with Claude Haiku 5.5, or **0.006 USD** with Claude Sonnet 5.5 (20 times more).

### Three monthly scenarios (USD, excluding tax)

| Service | 100 users | 1,000 users | 10,000 users |
|---|---|---|---|
| **Supabase** (database and sign-in) | 0 (Free, in testing) | 25 (Pro: no pausing, with backups) | 25 (Pro; still far from the 100,000 users included) |
| **Cloudflare** (hosting) | 0 | 0 | 5 (paid plan, so there's no daily limit on a promotion day) |
| **PostHog** (analytics) | 0 (3,000 events) | 0 (30,000 events) | 0 (300,000 events; free goes up to 1 million) |
| **Resend** (email) | 0 (300 emails) | 20 (3,000 emails hit the free limit of 100 a day) | 20 (30,000 emails) |
| **Claude API — Haiku 5.5** | 0.15 | 1.50 | 15 |
| **Total with Haiku** | **≈ 0.15** | **≈ 46.50** | **≈ 65** |
| *Total if you used Sonnet 5.5* | *≈ 3* | *≈ 75* | *≈ 350* |

On top of this come the domain (about 11 USD a year) and, if the app is in the stores, Apple (99 USD a year). Prices as of 20/11/2026; check them in the Price Annex and on the official pages.

![Three monthly cost scenarios for the boutique.](./images/v47_cenarios_financeiros.png)

*Three monthly cost scenarios for the boutique.*


### What these sums teach

1.  **Costs go up in steps, not in a straight line.** From 100 to 1,000 users, the bill jumps from almost zero to about 46 USD because you change plans (Supabase Pro, Resend Pro). From 1,000 to 10,000, with 10 times more people, it goes up by only about 40%.
2.  **The cost per user falls.** With 1,000 users, each one costs about 0.05 USD a month; with 10,000, less than 0.01.
3.  **AI is the variable that weighs most.** With 10,000 users, swapping Haiku for Sonnet multiplies the total by more than five. Choose the smallest model that does the task well and limit how many questions each person can ask per day.
4.  **The assumptions decide everything.** If each user asks the AI 50 questions instead of 5, the AI line multiplies by 10. Measure real use (Step 12) and redo the sums every month.

> **🧠 IN PLAIN WORDS — Token**
>
> A **token** is a piece of text the AI reads or writes: often a short word or a piece of a longer one. AI services charge per million tokens, the way water is paid by the cubic metre: one question costs little, but a million questions show up on the bill.
>
> **✅ WHAT YOU NEED TO REMEMBER**
>
> - AI counts, and charges, by tokens, not by questions.
> - Longer questions and answers use more tokens.
>
> **🔍 WHAT PROFESSIONALS CALL IT:** *input* and *output* tokens, which usually have different prices.

**Three rules so you don't get caught out:**

- Switch on spending alerts and maximum limits on every paid service (Reference 1).
- Make sure each customer's monthly fee or margin covers the cost they generate (Bonus Mission).
- Never leave the AI key in the front end: someone would use it at your expense (Mission 6, Case 1).

## 7.8 Three environments: local, test and production 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

So far you've created **one** Supabase project. For learning, that's enough. For an app with real customers, the professional rule is three separate environments:

| Environment | What for | In the boutique |
|---|---|---|
| **Local** | Building and trying things on your computer | `npm run dev` + automated tests (Vitest and, for the SQL, PGlite — Technical Annex A4) |
| **Test** (*staging*) | Rehearsing with fake data on a server just like the real one | A second Supabase project (for example `boutique-leila-test`) and a copy of the app at another address |
| **Production** | Real customers | The main Supabase project and the `boutiqueleila.com` domain |

Rules:

- Each environment has **its own** keys, kept in **its own** environment variables. Never use production keys on your computer "just to try something".
- A change always travels local → test → production, in that order.
- Real customer data **never** goes into the test environment.

> **🧠 IN PLAIN WORDS — PGlite vs Supabase**
>
> **PGlite** is a PostgreSQL database that runs inside your computer, with no internet. The 40 tests in the Technical Annex (A4) use it to check the SQL quickly and for free. But PGlite **is not** Supabase: it doesn't have the same sign-in system, settings or network. A test that passes on PGlite proves the SQL is right; it doesn't prove your Supabase project is secure. For that, repeat the security matrix (Step 10.2) in the test project and, carefully, in production.

## 7.9 Keeping the SQL as migrations 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

Pasting SQL into the Supabase editor works, but in three months nobody will know which changes were made, in what order, or how to undo them. The professional answer is **migrations**: every change to the database is a numbered file kept in Git.

> **🧠 IN PLAIN WORDS — migration and rollback**
>
> Picture a house's building log: "January, we put a door into the kitchen; March, we painted the living room". Whoever comes later knows what changed and in what order. A **migration** is a page of that log, written for the database. A **rollback** is the plan for undoing work that went wrong, like keeping the old door until you are sure the new one shuts properly.
>
> **✅ WHAT YOU NEED TO REMEMBER**
>
> - Every change to the database = a new, numbered file in Git.
> - Before you change the real database, know how to undo it.
>
> **🔍 WHAT PROFESSIONALS CALL IT:** *database migration* and *rollback*.

1.  In your project, create the folder `supabase/migrations/`.
2.  Save the SQL from Step 7.3 as `supabase/migrations/20261120090000_initial.sql` (date and time at the start of the name, so the files stay in order).
3.  Every future change is a **new** file (for example `…_add_sizes.sql`). Never edit a migration that has already run in production.
4.  For every migration, also write the **rollback plan**: the SQL that undoes the change, or why it can't be undone (dropping a column, for instance, deletes its data).

Then `git add`, `git commit` and `git push`, as in Step 5. The Supabase CLI (optional payments annex, A.3) can apply these migrations to each environment automatically; for now, it's enough that they exist, are in order and are in Git.

> **SECURITY WARNING — before changing the production database**
>
> Take a backup (Supabase's Pro plan has daily backups; on the free plan, export the data), apply the migration to the test environment first, rerun the tests, and only then apply it to production.

## The database's security tests

> **🚀 HOW PROFESSIONAL TEAMS DO IT:** the database's security tests can be automated too. The Technical Annex (A4) includes a script with 40 checks (profiles, products, orders, duplicates, stock, admin and deleted account) that runs the SQL from Step 7 on a test database.

## 10.7 End-to-end tests with Playwright 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

1.  In the terminal, inside the project, install Playwright and the browser it uses:

```bash
npm install -D @playwright/test
npx playwright install chromium
```

2.  Create the file `playwright.config.js` at the project root:

```js
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:5173' },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
})
```

3.  Create the `e2e` folder and, inside it, the file `shop.spec.js`:

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```js
import { test, expect } from '@playwright/test'

test('a visitor sees the items and picks a dress', async ({ page }) => {
  await page.goto('/')
  const dress = page
    .getByRole('article')
    .filter({ hasText: 'Blue dress' })
  await expect(dress).toBeVisible()
  const button = dress.getByRole('button')
  await button.click()
  await button.click()
  await expect(button).toHaveText('+ Add (2)')
  // With no session, the app asks for the email instead of the basket
  await expect(page.getByPlaceholder('Your email')).toBeVisible()
})

test('a sold-out item cannot be picked', async ({ page }) => {
  await page.goto('/')
  const scarf = page
    .getByRole('article')
    .filter({ hasText: 'Silk scarf' })
  await expect(scarf.getByRole('button')).toBeDisabled()
})

test('with no internet, the app warns', async ({ page, context }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await context.setOffline(true)
  await expect(page.getByText('No internet connection')).toBeVisible()
})
```

4.  Vitest also looks for `.spec.js` files and would try to run these tests. To stop it, add this to `vite.config.js`: on the first line, `import { configDefaults } from 'vitest/config'`; inside `defineConfig({ ... })`, before `plugins`:

```js
  test: {
    // The E2E tests (e2e folder) belong to Playwright, not Vitest
    exclude: [...configDefaults.exclude, 'e2e/**'],
    coverage: { include: ['src/**'] },
  },
```

5.  Before running, set the stock of "Silk scarf" to `0` in the Table Editor of your **test** project (the second test needs a sold-out item). Then run `npx playwright test`.

**Expected result:** `3 passed`. If a test fails, Playwright shows the step and what it found on screen; `npx playwright show-report` opens the report. We validated these three tests with the reference code from Step 8 and Playwright 1.65, in a real Chrome browser.

> **Warning:** E2E tests run against whichever Supabase project is in `.env.local`. Always use the test project, never the real shop's.

## 10.8 Measure coverage 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

1.  Install the measuring tool: `npm install -D @vitest/coverage-v8`
2.  Run `npx vitest run --coverage`.

With the reference code, the result shows `rules.js` with 100% of its lines, but only 83% of its **branches** (the paths through each `if` and each `||`). The missing branch is an item that is in the catalogue but not in the basket. Add this test to `src/rules.test.js`, inside the `describe`:

```js
test('items not in the basket count as zero', () => {
  expect(basketTotal({ 1: 1 }, products)).toBe(45)
})
```

Run it again: `rules.js` reaches 100% on everything. The project total stays low (about 12%), because the screens (`App.jsx`, `Basket.jsx`…) are tested by Playwright, not Vitest. This is what Mission 8 means by "the percentage for the whole project is misleading".

## 11.6 Automated tests on every push (GitHub Actions) 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

With automatic publishing, every `git push` goes live. That's why every `git push` should run the tests first. This is called **continuous integration** (*CI*); publishing automatically afterwards is **continuous delivery** (*CD*).

1.  In your project, create the file `.github/workflows/tests.yml` containing:

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```yaml
name: Tests
on:
  push:
    branches: [main]
  pull_request:
jobs:
  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx vitest run
      - run: npm run build
```

2.  `git add`, `git commit` and `git push`.
3.  On GitHub, open the **Actions** tab: you'll see the tests running. Green means they passed; red means something failed, and GitHub shows which step.

The tests on GitHub don't need your Supabase keys, because they only test `src/rules.js` and the build. **Never put keys in the `.yml` file**: if you ever need them, use **Settings → Secrets and variables → Actions**. Action versions (`@v6`) change over time: check the latest at [github.com/actions/checkout](https://github.com/actions/checkout).

> **🧠 IN PLAIN WORDS — CI/CD**
>
> **CI** is a tireless colleague who, every time you hand in new work, runs all the tests and tells you if anything broke. **CD** is that same colleague publishing the new version once everything is green.
>
> **✅ WHAT YOU NEED TO REMEMBER**
>
> - CI = automated tests on every push.
> - CD = automatic publishing once the tests pass.
> - Green in the **Actions** tab = good to go.
>
> **🔍 WHAT PROFESSIONALS CALL IT:** *Continuous Integration* and *Continuous Delivery/Deployment*. The `.yml` file describes a *workflow* (or *pipeline*).

## After launch: keeping the app alive 🚀

*🚀 HOW PROFESSIONAL TEAMS DO IT — bonus: this is how the work is done in a company. You can finish the book without this section.*

*A published app is like a shop with its doors open: it needs looking after every week, not just on opening day.*

![Bryan looks after the app like a plant](./images/i22_manter.jpg)


Six months after launch, the boutique app greeted Bryan one Monday with a yellow warning on GitHub: 14 outdated dependencies, one with a known security flaw. Gabriel shrugged. "Welcome to the part nobody films."

## The maintenance plan

| Task | How often | How |
|---|---|---|
| **Dependencies** | Monthly (and straight away for a security alert) | `npm outdated` to see what's changed; `npm audit` for known flaws; turn on **Dependabot** alerts on GitHub (Settings → Code security). Update one thing at a time and run the tests |
| **Versions** | Every release | Number your versions (1.0.0, 1.1.0, 1.1.1: major, minor, fix) and record what changed in `CHANGELOG.md`. In Git, tag the release with `git tag v1.1.0` |
| **Backups** | Daily (automatic on the Pro plan) and before every migration | Check they exist **and** that you can restore them: a backup that has never been tested is a hope, not a backup |
| **Migrations** | Every database change | Numbered files in Git, with a rollback plan (Step 7.9) |
| **Rollback** | When a release goes wrong | On Cloudflare, go back to the previous Worker version (**Deployments**); in Git, `git revert`; in the database, the rollback migration |
| **Logs** | Weekly | Sentry for errors (Step 12); Supabase **Logs** and Cloudflare logs |
| **Monitoring** | Continuous | A free uptime-checking service that warns you if the app stops responding; spending alerts on paid services |
| **CI/CD** | Every push | Tests on GitHub Actions (Step 11.6) before publishing |
| **Environments** | Always | Local → test → production (Step 7.8) |
| **Recovery** | Rehearse twice a year | Incident plan (Reference 1, section 8): who does what if the app goes down or data leaks |

## Weekly routine (20 minutes)

- ☐ Check new errors in Sentry and pick one to fix.
- ☐ Check for security alerts on GitHub.
- ☐ Confirm the latest backup exists.
- ☐ Check spending on paid services.
- ☐ Read customers' messages.

> **🧠 IN PLAIN WORDS — Dependency**
>
> A **dependency** is someone else's code that your app uses (React, supabase-js). It saves you months of work, but it also brings its bugs and security flaws with it. Updating dependencies is like changing your tyres: not exciting, but it keeps you on the road.
>
> **✅ WHAT YOU NEED TO REMEMBER**
>
> - Dependency = other people's code inside your app.
> - Update one at a time and run the tests afterwards.
>
> **🔍 WHAT PROFESSIONALS CALL IT:** *dependencies* or *packages*, which npm installs.

A prompt for the monthly check-up:

    Run npm outdated and npm audit and explain the results in plain
    English. Suggest an order for the updates, one at a time,
    starting with security fixes. For each, tell me the risk of
    breaking something and which tests I should run afterwards.

## ✔ Maintenance checklist

- ☐ Dependabot is switched on.
- ☐ I have a `CHANGELOG.md` and my releases are tagged in Git.
- ☐ I've restored a backup at least once, in the test environment.
- ☐ I can roll back to the previous version of the app in under 5 minutes.
- ☐ I have a written incident plan.
