# 🔬 Going further

Extra sections for anyone who wants to understand more. The book works without them.

[← Back to the start](./)

## The kinds of API you'll hear about

> **🔬 FOR THE CURIOUS — the kinds of API you'll hear about**
>
> - **Internal API:** your own lab's. In the boutique, it is the API Supabase creates from your tables and the `create_order` function.
> - **External API:** another company's, which your app uses. Stripe (payments), Sentry (errors) and PostHog (analytics) are external APIs.
> - **REST:** the most common style. Each thing has its own address (`/products`, `/orders`) and you ask with simple verbs: read, create, change, delete. It's like ordering dishes from a fixed menu. The Supabase API you use is REST.
> - **GraphQL:** you ask for exactly the fields you want in a single question, like building your own plate. Supabase offers it too (`pg_graphql`), but the boutique doesn't need it.
>
> You don't have to choose now: the AI uses whatever your project already has. What matters is understanding, when it says "I'll call the Supabase REST API", that it is asking the lab through the waiter.

## The Network tab

> **🔬 FOR THE CURIOUS — the Network tab**
>
> With the tutorial app open (Step 8), press F12 → **Network** and watch the requests go by: address, method, status code and response. The Supabase library makes these requests for you, but underneath it's always the same: request, response, JSON.

## Why Many Apps Die After Launch 🔬

*🔬 FOR THE CURIOUS — optional: it goes deeper into the mission, but you don't need this section to carry on.*

On the night the boutique app went online, Bryan went to bed at three in the morning, convinced the mission was complete. At breakfast, his mother put her phone in front of him.

"How many people used the app last night?"

"…Three. Me, you and Vozica."

"Then the app exists. Now it has to live."

An app online is like a shop open on a street with no shop window: the doors are open, but nobody knows. Most apps don't die from a technical error. They die from one of these four causes.

### Cause 1 — No validation

The app solves a problem nobody has, or one people already solve well another way.
**Warning sign:** friends say "it's really cool" and never open it again.
**Remedy:** go back to Mission 1. Ask about past behaviour and use the problem validation table.

### Cause 2 — No marketing

The app is good, but nobody knows it exists. "If I build it, they will come" is a line from a film, not a plan.
**Warning sign:** you can't say where your first 100 users are.
**Remedy:** write down where they already are (a group, a school, a shop, a community) and take the app to them in person. Vozica gave the address to every customer who came into the shop, on a card with a QR code.

### Cause 3 — Poor UX

People arrive, don't understand and leave. They don't complain: they just don't come back.
**Warning sign:** lots of sign-ups and few main actions (orders, bookings, messages).
**Remedy:** watch three real people use the app without helping them (the 5 UX Laws in Mission 2). Where they hesitate is where the problem is.

### Cause 4 — No feedback from users

The creator decides alone what comes next, based on what they think.
**Warning sign:** a user has no way to tell you "this doesn't work".
**Remedy:** a "Give feedback" button or a visible email address, a reply within 48 hours and one conversation a week with a real user.

```
  Launch
      │
      ▼
  Nobody knows? ────── yes ──► Cause 2 (marketing)
      │ no
      ▼
  They arrive but don't use it? ── yes ──► Cause 3 (UX)
      │ no
      ▼
  They use it once and don't come back? ── yes ──► Cause 1
      │ no                          (validation) + Cause 4 (listen)
      ▼
  The app is alive. Measure and improve (Mission 10).
```

### Checklist before announcing the app

- ☐ I have spoken to at least 10 people who have the problem (Mission 1).
- ☐ I know where the first 100 users are and how I'll reach them.
- ☐ I have watched at least 3 people use the app without help and fixed where they hesitated.
- ☐ The app has a visible way for people to send me feedback and errors.
- ☐ I know what the main action is and will count it every week (Mission 10).
- ☐ I have set time aside to answer users in the first two weeks.
- ☐ I have a plan for the first 4 weeks, not just for launch day.

> **⚡ HANDS-ON (15 min)**
>
> Come up with three names for your app and check with a domain registrar whether the `.com` is free (just check, don't buy). Then click the padlock on a website you use and see who the HTTPS certificate belongs to.
>
> **Result:** a chosen domain name and the confidence to recognise a site with HTTPS.

![What the HTTPS padlock guarantees.](./images/v34_https.png)

*What the HTTPS padlock guarantees.*

## What each test doesn't prove

> **🔬 FOR THE CURIOUS — what each test doesn't prove**
>
> No test, on its own, proves the app is ready. A unit test doesn't prove the pieces work together; an integration test doesn't prove a user can complete the task; an E2E test doesn't prove the app resists attacks; a security test doesn't prove there's no other flaw; a performance test doesn't show how it copes with thousands of people at once. Tools for going further: Playwright (E2E) and Lighthouse in Chrome (performance).

## Why App Stores Reject Apps 🔬

*🔬 FOR THE CURIOUS — optional: it goes deeper into the mission, but you don't need this section to carry on.*

The boutique app's first submission to Google Play came back within two days. The reason: the data safety form said the app didn't collect addresses. It did.

"They rejected me!" said Bryan.

"They rejected the *submission*," his mother replied. "You fix it, explain and send it again. It's part of the journey."

Stores reject apps to protect users. Almost every rejection falls into one of these five groups.

| Reason | What the store sees | Typical example | How to avoid it |
|---|---|---|---|
| **Privacy** | The app collects data without saying so, or has no privacy policy | The data form says "doesn't collect addresses", but the app asks for the address; there is no way to delete the account | A truthful, published privacy policy; the data form filled in with what the app *actually* does; an option to delete the account |
| **Spam and copies** | An app almost identical to many others, or a website put in a "box" with nothing added | Several identical apps with only the name changed; a wrapped website with nothing app-like | One clear, useful function; for a PWA in the stores, explain what the app does that the site doesn't |
| **False features** | The description or screenshots promise what the app doesn't have | Screenshots with a payments screen that doesn't exist yet; "coming soon" buttons | Real screenshots of the submitted version; describe only what works today |
| **Serious bugs** | The app crashes, goes blank or won't let the reviewer in | The reviewer has no account and the app only works when signed in | The 10 Tests in Mission 8; give the reviewer a demo account with instructions |
| **Inappropriate content** | Offensive or dangerous content, or the wrong age rating; user-generated content without moderation | An app with chat between strangers and no way to report or block | An honest age-rating questionnaire; report and block buttons wherever there is user content |

### Before you tap "Submit"

- ☐ The privacy policy is published and tells the truth about all the data.
- ☐ The store's data form matches the policy and the app.
- ☐ There is a way to delete the account and the data.
- ☐ The screenshots and description show only what exists in this version.
- ☐ The reviewer has a demo account and instructions to reach the main feature.
- ☐ I have run the 10 Tests from Mission 8 on a real phone.
- ☐ If there is user content, there is report and block.

![What happens after you submit the app.](./images/v38_revisao_apps.png)

*What happens after you submit the app.*


### If the app is rejected

1.  Read the whole message. It almost always gives the exact rule and the screen involved.
2.  Fix only what was asked.
3.  Reply politely, in a few lines: what you changed and where the reviewer can check it.
4.  Submit again. If you disagree, use the store's appeal channel, with facts.

> **🧠 IN PLAIN WORDS — Store review**
>
> A review is like a car's roadworthiness test. Failing doesn't mean the car is no good: it means a bulb has blown. You change the bulb and come back.

The rules change: read the official guidelines before every submission ([Apple's App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and [Google Play's Developer Program Policies](https://play.google/developer-content-policy/)).

> **⚡ HANDS-ON (25 min)**
>
> Write your app's store listing: a name (up to 30 characters), a short description (up to 80), three hand-drawn screenshots and the list of personal data the app collects.
>
> **Result:** your store listing and a first draft of your privacy list.

![The most common reasons for rejection.](./images/v39_motivos_rejeicao.png)

*The most common reasons for rejection.*

## The 5 Metrics That Matter Most After Launch 🔬

*🔬 FOR THE CURIOUS — optional: it goes deeper into the mission, but you don't need this section to carry on.*

After launch, the numbers start arriving and it's easy to drown in them. These five are enough to know whether the app is growing, stalling or dying. The numbers below are an **example** with the boutique, so you can see the maths.

### 1. DAU — Daily active users

**What it is:** how many different people used the app in one day.
**Example:** on Tuesday, 40 customers opened the app. DAU = 40.
**Question it answers:** is the app part of people's day?

### 2. MAU — Monthly active users

**What it is:** how many different people used the app at least once in the month.
**Example:** in March, 300 different customers. MAU = 300.
**Trick:** divide DAU by MAU. 40 ÷ 300 ≈ 13%: on average, a customer uses the app about 4 days a month. For a clothes shop that's great; for a messaging app it would be weak. Always compare with the type of app.

### 3. Retention — How many come back

**What it is:** of those who tried it, how many came back after X days.
**Example:** 100 people installed the app in week 1; 35 came back after 7 days. D7 retention = 35 ÷ 100 = 35%.
**Question it answers:** does the app have real value? It is the king of metrics (this mission's Debriefing).

![A retention curve and what it tells you.](./images/v41_retencao.png)

*A retention curve and what it tells you.*


### 4. Churn — How many give up

**What it is:** the percentage of users (or paying customers) who stop using the app in a period. It's the opposite of retention.
**Example:** at the start of April, 200 customers paid for the free-delivery subscription; 10 cancelled during the month. Monthly churn = 10 ÷ 200 = 5%.
**Question it answers:** does the bucket have a hole? At 5% a month, with no new customers, you would lose almost half of today's customers in a year (0.95 to the power of 12 ≈ 0.54).

![Churn: who leaves and why.](./images/v42_churn.png)

*Churn: who leaves and why.*


### 5. Conversion — How many do what matters

**What it is:** of those who reach a step, how many take the next action.
**Example:** 500 people viewed the catalogue; 50 ordered. Conversion = 50 ÷ 500 = 10%.
**Question it answers:** where do people give up? Measure the conversion of each step of the funnel (Step 12) and tackle the step with the biggest drop.

### Summary in one table

| Metric | Calculation | Example | If it's low… |
|---|---|---|---|
| **DAU** | Different people in a day | 40 | Create a reason to come back (news, useful alerts) |
| **MAU** | Different people in a month | 300 | You need more people trying it (Mission 7: marketing) |
| **D7 retention** | Came back ÷ joined | 35% | The problem is the app's value: go back to Mission 1 |
| **Monthly churn** | Left ÷ there at the start | 5% | Ask those who left why, before looking for new customers |
| **Conversion** | Took the action ÷ reached the step | 10% | The problem is UX at that step: the 5 Laws in Mission 2 |

> **🧠 IN PLAIN WORDS — Churn**
>
> Imagine a bucket with a hole. Retention is the water that stays; churn is the water that leaks out. Filling the bucket with ads before plugging the hole is throwing money away.

**Bryan's rule:** pick **one** metric to improve in each two-week cycle. Anyone who tries to improve all five at once improves none.

> **⚡ HANDS-ON (15 min)**
>
> Choose your app's main metric and the 4 events you'll measure. Make a sheet with one column per day for the first 7 days.
>
> **Result:** your launch dashboard, ready to fill in.

![A simple product dashboard for the first week.](./images/v43_painel_produto.png)

*A simple product dashboard for the first week.*
