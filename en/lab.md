# Project lab

Thirteen projects to practise the method, from the simplest to the most demanding.

[← Back to the start](./)

## Complementary content 2 — Project lab

**Goal:** practise the method with thirteen projects different from the boutique, from the simplest to the most demanding, each with a new challenge.

![Three new projects to practise the method](./images/n14_laboratorio.jpg)

Each project comes with the problem, the MVP, the tables, the security rules and an "extra challenge". Use the same path as the tutorial: prototype → `CLAUDE.md` → tables with GRANT and RLS → screens → tests → publishing.

## Project A — Class book swap 📚

**Problem:** students buy new school books every year, while last year's sit unused at home.

**MVP:** (1) post a book for swap or donation; (2) search by subject and year; (3) request a book; (4) the owner accepts or declines.

| Table | Main columns |
|---|---|
| `profiles` | id, display_name, class |
| `books` | id, owner_id, title, subject, year, condition, available |
| `requests` | id, book_id, requester_id, status (pending, accepted, declined) |

**Security rules:**

- Every signed-in user sees the available books; only the owner can change or delete theirs.
- A request is seen only by the requester and the book's owner.
- Accepting a request is a **server function** that, in one transaction, marks the request as accepted, declines the other requests for the same book and marks the book as unavailable.

**Extra challenge:** nobody can request their own book, or have more than 3 pending requests. Where do you put these rules?

**Mind the privacy:** this is an app for minors. Show only the first name and the class, never the email. Agree on it with the school and the parents or guardians before using it.

![Project A: main screen, data model and architecture.](./images/lab_A.png)

*Project A: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** post, search, request, accept or decline.
- **Version 2:** a limit of 3 pending requests and no requesting your own book.
- **Version 3:** a waiting list per book and a notice when it becomes available.

**Future expansions (ideas, not obligations):** cover photo (Storage, with a size limit); several school years and classes; a panel for the teacher in charge.


## Project B — Neighbourhood barber bookings ✂️

**Problem:** the barber loses customers because he can't answer the phone while cutting hair, and there are double bookings.

**MVP:** (1) see free slots; (2) book a time; (3) cancel up to 2 hours before; (4) the barber (admin) sees the day and marks no-shows.

| Table | Main columns |
|---|---|
| `profiles` | id, role (customer, admin) |
| `services` | id, name, duration_min, price |
| `bookings` | id, customer_id, service_id, starts_at, ends_at, status |

**Security rules:**

- Customers see the taken slots **without** knowing who took them.
- Each customer only sees and cancels their own bookings.
- Booking is a **server function** that checks for overlaps. To stop two bookings at the same time, even with two simultaneous taps, ask Claude Code for an **exclusion constraint** (`exclude using gist`) on the time range.

> **🧠 IN PLAIN WORDS — exclusion constraint**
>
> Think of a meeting room's booking diary that refuses a booking on its own if the room is already taken at that time. An **exclusion constraint** is that rule inside the database: two bookings cannot overlap, even if they arrive in the same second.
>
> **✅ WHAT YOU NEED TO REMEMBER**
>
> - The database, not the screen, stops the overlap.
> - Ask Claude Code for it by name and test it with two bookings at the same time.
>
> **🔍 WHAT PROFESSIONALS CALL IT:** *exclusion constraint* (`exclude using gist`). In PostgreSQL it needs the `btree_gist` extension.

**Extra challenge:** time zones. Store times as `timestamptz` and show them in the customer's local time.

![Project B: main screen, data model and architecture.](./images/lab_B.png)

*Project B: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** see slots, book, cancel, the barber's day.
- **Version 2:** the exclusion constraint and time zones (timestamptz).
- **Version 3:** an e-mail reminder the day before.

**Future expansions (ideas, not obligations):** several barbers, each with their own diary; a waiting list when someone cancels; a monthly no-show report.


## Project C — Sports club sign-ups ⚽

**Problem:** training sign-ups happen through messages, and the coach doesn't know how many are coming or whether the consent forms are up to date.

**MVP:** (1) training calendar; (2) sign up an athlete (limited places); (3) attendance list for the coach; (4) a notice when a session is cancelled.

| Table | Main columns |
|---|---|
| `profiles` | id, role (guardian, coach) |
| `athletes` | id, guardian_id, name, age_group |
| `sessions` | id, date, age_group, places |
| `sign_ups` | id, session_id, athlete_id, present |

**Security rules:**

- Each guardian only sees their own athletes and their sign-ups.
- The coach sees every athlete in their age group, but can't change personal data.
- Signing up is a **server function** that locks the session (`for update`), checks the places and prevents duplicate sign-ups, like the stock in the boutique.

**Extra challenge:** the athletes are minors. Which data is truly necessary? Write the privacy policy in language a parent would understand.

![Project C: main screen, data model and architecture.](./images/lab_C.png)

*Project C: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** calendar, sign up, attendance, cancellation notice.
- **Version 2:** places with no duplicates and up-to-date consent.
- **Version 3:** push notifications when a session changes.

**Future expansions (ideas, not obligations):** several age groups and coaches; club fees (with test payments); attendance history per athlete.


## Project D — Medical clinic bookings 🩺

**Problem:** patients phone to book appointments and the line is always busy; no-shows leave empty slots.

**Features:** (1) see free slots by speciality and doctor; (2) book and cancel; (3) reminder the day before; (4) reception sees the day's diary.

| Table | Main columns |
|---|---|
| `patients` | id, name, phone, date_of_birth |
| `doctors` | id, name, speciality |
| `slots` | id, doctor_id, starts_at, ends_at, free |
| `appointments` | id, patient_id, slot_id, status (booked, attended, no-show, cancelled) |

**Technical challenges:** two patients can't book the same slot (a `book` function with locking, like the boutique's stock); automatic email reminders; reception sees everyone, each patient sees only their own.

**Possible monetisation:** SaaS per clinic, with a monthly fee per doctor.

**Mind the privacy:** **health data has stronger legal protection in most countries.** In the MVP, don't store reasons for appointments or diagnoses. Before real use, a data protection professional and the clinic's approval are essential. This project is for practising with made-up data.

![Project D: main screen, data model and architecture.](./images/lab_D.png)

*Project D: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** slots, book and cancel, reminder, reception's diary.
- **Version 2:** slot locking and automatic reminders.
- **Version 3:** a no-show report and a waiting list.

**Future expansions (ideas, not obligations):** several clinics (SaaS per clinic); a diary the doctor can export to their calendar; made-up data only until there is professional approval.


## Project E — School management: homework 🎒

**Problem:** homework is dictated in class, ends up in different notebooks and parents don't know what needs doing.

**Features:** (1) the teacher posts an assignment per class, with a deadline; (2) the student sees their list and marks items as done; (3) the parent sees their child's list.

| Table | Main columns |
|---|---|
| `profiles` | id, display_name, role (student, teacher, parent) |
| `classes` | id, name, school_year |
| `class_members` | class_id, profile_id |
| `assignments` | id, class_id, teacher_id, title, due_date |
| `completions` | assignment_id, student_id, done_at |
| `children` | parent_id, student_id |

**Technical challenges:** three roles with different permissions on the same table (RLS with several rules); the parent–student link must be confirmed by the school, not declared by the parent.

**Possible monetisation:** annual licence per school; free for individual teachers.

**Mind the privacy:** minors' data. Minimum data, nothing visible between families, and only with the school's agreement.

**Extension — study mode (formerly "Study Buddy"):** add to each assignment a list of steps the student ticks off and a 25-minute study timer. Technical challenge: progress is private (only the student sees it); the teacher sees only "handed in / not yet".

![Project E: main screen, data model and architecture.](./images/lab_E.png)

*Project E: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** classes, assignments, completions, parent view.
- **Version 2:** three roles that see different things.
- **Version 3:** a weekly e-mail summary for parents.

**Future expansions (ideas, not obligations):** teacher attachments (PDF, with a limit); the class test calendar; several school years without mixing data.


## Project F — Apartment building 🏢

**Problem:** notices on paper in the lift, service charges paid with no clear record, and repairs reported by phone to someone who doesn't always answer.

**Features:** (1) notices from the management; (2) each flat sees its charges and what is outstanding; (3) report a fault with a photo; (4) book the common room.

| Table | Main columns |
|---|---|
| `flats` | id, label, share |
| `residents` | profile_id, flat_id, role (owner, tenant, manager) |
| `charges` | id, flat_id, month, amount, paid_at |
| `issues` | id, flat_id, description, photo_url, status |
| `bookings` | id, flat_id, space, starts_at, ends_at |

**Technical challenges:** charges calculated on the server from each flat's share; photos in a file store with restricted access; bookings without overlaps (an exclusion constraint, as with the barber).

**Possible monetisation:** white label for property management companies, with a monthly fee per building.

![Project F: main screen, data model and architecture.](./images/lab_F.png)

*Project F: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** flats, charges, issues, room bookings.
- **Version 2:** charges by share and bookings without overlaps.
- **Version 3:** notices from the manager to everyone.

**Future expansions (ideas, not obligations):** meeting minutes as PDF; simple votes, one per flat; export the year's accounts.


## Project G — Restaurant: bookings and takeaway orders 🍝

**Problem:** bookings arrive by phone, messages and social media; takeaway orders are scribbled down in a hurry and come out wrong.

**Features:** (1) book a table for a date, time and party size; (2) order dishes to collect at a set time; (3) the kitchen sees orders in time order.

| Table | Main columns |
|---|---|
| `tables` | id, seats |
| `bookings` | id, customer_id, table_id, starts_at, party_size, status |
| `dishes` | id, name, price, available |
| `orders` | id, customer_id, pickup_time, total, status |
| `order_items` | order_id, dish_id, quantity, unit_price |

**Technical challenges:** automatically assigning the right table for the party size; limiting how many orders the kitchen accepts per 15 minutes; a daily menu that changes without deleting old orders.

**Possible monetisation:** a fixed monthly fee per restaurant, with no commission per order (a strong argument against delivery platforms).

![Project G: main screen, data model and architecture.](./images/lab_G.png)

*Project G: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** bookings, menu, takeaway order, kitchen.
- **Version 2:** kitchen capacity per half hour.
- **Version 3:** pay in advance, in test mode.

**Future expansions (ideas, not obligations):** a kitchen screen with live orders; daily specials and clearly shown allergens; points for regular customers.


## Project H — Local market: artisans' marketplace 🧺

**Problem:** the region's artisans sell at fairs once a month; the rest of the time they have no shop window.

**Features:** (1) each artisan creates their shop and products; (2) customers search by category and town; (3) order and arrange collection; (4) review after buying.

| Table | Main columns |
|---|---|
| `sellers` | id, profile_id, shop_name, town, verified |
| `products` | id, seller_id, name, price, stock |
| `orders` | id, customer_id, seller_id, total, commission, status |
| `items` | order_id, product_id, quantity, unit_price |
| `reviews` | order_id, rating, comment |

**Technical challenges:** two kinds of user with different dashboards; each seller sees only their own orders; only buyers can review, and only once; sellers verified before they appear.

**Possible monetisation:** commission per sale, or a monthly fee for featured sellers.

![Project H: main screen, data model and architecture.](./images/lab_H.png)

*Project H: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** shops, products, order, review.
- **Version 2:** commission worked out on the server and one review per order.
- **Version 3:** payments split per seller (test mode).

**Future expansions (ideas, not obligations):** seller checks by the team; search by town; a sales panel for each artisan.


## Project I — Estate agency 🏠

**Problem:** interested buyers send the same question through five channels and agents lose contacts between the portal, the phone and email.

**Features:** (1) property catalogue with photos and filters; (2) request a viewing; (3) each agent sees their contacts and the status of each; (4) the director sees the team's numbers.

| Table | Main columns |
|---|---|
| `properties` | id, agent_id, type, bedrooms, price, town, status |
| `photos` | id, property_id, url, position |
| `leads` | id, property_id, name, phone, email, consent |
| `viewings` | id, lead_id, agent_id, date, outcome |

**Technical challenges:** lots of photos (file storage and resized images); fast searches with several filters (indexes); leads visible only to the agent responsible and the director.

**Possible monetisation:** SaaS per agency, priced per agent.

**Mind the privacy:** leads are third parties' personal data: record consent and allow deletion.

![Project I: main screen, data model and architecture.](./images/lab_I.png)

*Project I: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** properties, photos, lead with consent, viewings.
- **Version 2:** each agent sees only their own leads.
- **Version 3:** filters and alerts for new properties.

**Future expansions (ideas, not obligations):** a map with the rough area (never the exact address); a viewings report per agent; delete leads after a set period.


## Project J — Course platform 🎓

**Problem:** a trainer gives the same in-person course ten times a year and wants to sell it online, with each student's progress.

**Features:** (1) course catalogue with video and text lessons; (2) buy or enrol; (3) mark lessons as watched and see the percentage; (4) certificate at the end.

| Table | Main columns |
|---|---|
| `courses` | id, trainer_id, title, price, published |
| `lessons` | id, course_id, position, title, video_url |
| `enrolments` | id, course_id, student_id, paid_at |
| `progress` | enrolment_id, lesson_id, watched_at |
| `certificates` | id, enrolment_id, code, issued_at |

**Technical challenges:** only enrolled students see the lessons (RLS and temporary video links); the certificate is issued only on the server when every lesson has been watched; a certificate code that third parties can verify.

**Possible monetisation:** sale per course, a subscription to all of them, or licences for companies to train their teams.

![Project J: main screen, data model and architecture.](./images/lab_J.png)

*Project J: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** courses, lessons, enrolment, progress.
- **Version 2:** access only for those who paid, and a verifiable certificate.
- **Version 3:** test-mode payments and coupons.

**Future expansions (ideas, not obligations):** short quizzes after each lesson; a public page to check a certificate by its code; comments per lesson, with moderation.


## Project K — My Budget 💰

**Problem:** pocket money or the first pay packet vanishes and nobody knows where it went.

**Features:** (1) record money in or money out, with a category and date; (2) see the balance and the total per category for the month; (3) set a limit per category and get a warning when you go over it.

| Table | Main columns |
|---|---|
| `transactions` | id, owner_id, kind (in or out), amount, category, date, note |
| `limits` | owner_id, category, monthly_amount |

**Security rules:** each person sees only their own transactions and limits (RLS on `owner_id`).

**Ideas practised:** variables, types (the amount is a number, not text), conditions ("over the limit?"), loops (adding up the month), pure functions that are easy to test (Training).

**Simpler version:** start with no sign-in and no back end, keeping the data on the device only (`localStorage`). That way there's no personal data on a server. Warn the user that clearing the browser's data wipes everything.

**Extra challenge:** money values cause rounding errors (`0.1 + 0.2` doesn't equal `0.3` in JavaScript). Store amounts in cents (whole numbers) and write a test that proves it.

**Mind the privacy:** financial data is personal. Never ask for bank details or card numbers: this app only records what the person types in.

![Project K: main screen, data model and architecture.](./images/lab_K.png)

*Project K: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** record, balance and totals, limit with a warning.
- **Version 2:** amounts in cents, with a test that proves it.
- **Version 3:** login and a database to use it on several devices.

**Future expansions (ideas, not obligations):** a monthly chart by category; a savings goal; export to CSV.


## Project L — AI Study Assistant 🤖

**Problem:** before a test, students want practice questions on the topic, and the teacher hasn't time to write them for everyone.

**Features:** (1) the student pastes a summary of the topic (their own text); (2) the app asks an AI model for 5 multiple-choice questions with explanations; (3) the student answers and sees the score; (4) they can flag a question as wrong or confusing.

| Table | Main columns |
|---|---|
| `study_sessions` | id, student_id, topic, created_at |
| `questions` | session_id, question, options (JSON), correct, explanation, flagged_wrong |

**Technical challenges:**

- **The AI API key stays on the server**, in a function (for example a Supabase Edge Function, as in the optional payments annex), never in the front end. Whoever has the key spends your money.
- Ask for the answer as **JSON** in a fixed format and validate it before showing it (Training, Session 10).
- Set a limit of requests per student per day, and a spending alert with the AI provider (Mission 12).

**Responsible AI:** the app says clearly that the questions are AI-generated and may contain mistakes; the "this question is wrong" button exists for that reason. Don't send names or personal data to the model: only the topic text.

**Ages and accounts:** the AI provider account belongs to the adult or the school, and each provider's terms (minimum age, use by minors) apply to the app's users. Check them before opening the app to students.

![Project L: main screen, data model and architecture.](./images/lab_L.png)

*Project L: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** paste notes, make 5 questions, answer, flag mistakes.
- **Version 2:** a per-student daily limit and a spending alert.
- **Version 3:** the teacher reviews flagged questions.

**Future expansions (ideas, not obligations):** spaced repetition of missed questions; question banks approved by the teacher; a no-AI mode with saved questions.


## Project M — FitTrack: training diary 🏃

**Problem:** people who start exercising often give up because they can't see their progress.

**Features:** (1) log a workout (type, minutes, date); (2) see total minutes per week on a chart; (3) set a weekly goal and see the percentage achieved.

| Table | Main columns |
|---|---|
| `workouts` | id, owner_id, kind, minutes, date |
| `goals` | owner_id, minutes_per_week |

**Security rules:** each person sees only their own workouts and goals (RLS on `owner_id`).

**What's new technically:** data over time and **charts**: grouping workouts by week, handling dates and showing progress.

**Simpler version:** no sign-in and no server, with the data kept on the device only (`localStorage`).

**Careful:** this is **not** a health app. Don't record weight, illnesses, medication or medical advice: health data comes with stricter legal rules, especially when users are minors. Goals are chosen by each person; the app doesn't impose targets.

**Extra challenge:** make the chart accessible: add a sentence that describes it ("This week: 120 of 150 minutes") and a table with the same numbers.

![Project M: main screen, data model and architecture.](./images/lab_M.png)

*Project M: main screen, data model and architecture.*

**🧭 Lab sheet**

- **Version 1 (MVP):** log, weekly total, weekly goal.
- **Version 2:** a chart with matching text and table.
- **Version 3:** login to keep the history across devices.

**Future expansions (ideas, not obligations):** a streak of weeks on target; an optional reminder the person chooses; export the history.


## Compare the first three

| | Boutique | Books | Barber | Club |
|---|---|---|---|---|
| Limited resource | Stock | The book itself | Hours in the day | Places in the session |
| Server function | create_order | accept_request | book_slot | sign_up |
| Protection against duplicates | Idempotency key | Request status | Exclusion constraint | `unique (session_id, athlete_id)` |
| Most sensitive data | Address | Minors' data | People's schedules | Minors' data |

Notice the pattern: in every app there is **a resource that runs out** and a **server function** that protects it. Once you recognise the pattern, you can ask the AI for the right solution the first time.

## Compare the seven new ones

| Project | Limited resource | Server function | Most sensitive data |
|---|---|---|---|
| Clinic | Each doctor's slots | `book` | Health data |
| School management | — (the risk is visibility) | `link_child` | Minors' data |
| Apartment building | Common room; charge amounts | `calculate_charges`, `book_room` | Each flat's financial situation |
| Restaurant | Tables and kitchen capacity | `book_table`, `create_order` | Customers' contact details |
| Marketplace | Each artisan's stock | `create_order`, `review` | Addresses and payments |
| Estate agency | — (the risk is visibility) | `assign_lead` | Buyers' contact details |
| Courses | Access to lessons | `issue_certificate` | Payment data |

In the projects with no resource that runs out, the server function protects something else: **who can see what**.

## Compare the last three

| Project | Difficulty | What's new technically | Main caution |
|---|---|---|---|
| K — My Budget | ⭐⭐ | Sums, limits and cents; a version with no server | Personal financial data |
| L — AI Study Assistant | ⭐⭐⭐⭐ | Calling an AI model from the server; validating JSON | Secret key, costs and wrong answers |
| M — FitTrack | ⭐⭐ | Charts and data over time | Not handling health data |
