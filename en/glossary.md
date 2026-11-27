# Full illustrated glossary

The complete glossary, with comparisons, boutique examples, common mistakes and tips.

[← Back to the start](./)

## Complementary content 4 — Illustrated glossary

![The library of glossary words](./images/i23_glossario.jpg)


Each term has an icon, a short explanation, an everyday comparison ("Like…"), the boutique example, the most common mistake, a practical tip and where you meet it in the book (M = mission). The terms are grouped by theme.

## Idea and design

**💡 Vibe coding** · *Where: M3, M11*  
Building software by describing what you want in natural language and letting an AI write the code. **Like:** Ordering a cake by describing it, not baking it. **In the boutique:** Bryan asks C.A.L.V.I.N. for the products screen.  
⚠️ **Common mistake:** Thinking you just ask and paste, without reviewing or testing.  
💡 **Tip:** Always use the method: plan, small steps, review and tests.

**💬 Prompt** · *Where: M1*  
The written instruction you give the AI. **Like:** The order slip you hand the kitchen. **In the boutique:** "Create the basket screen with the total in US dollars".  
⚠️ **Common mistake:** Writing one vague sentence and expecting the right result.  
💡 **Tip:** Use the five parts: goal, context, constraints, output and definition of done.

**🎯 MVP** · *Where: M1*  
Minimum Viable Product: the smallest version that solves the main problem. **Like:** A bicycle before a car: it already gets you there. **In the boutique:** See items, order and Grandma gets the list.  
⚠️ **Common mistake:** Putting everything into the first version.  
💡 **Tip:** Ask: what is the one thing that must work for someone to pay or come back?

**🧭 Flow** · *Where: M2*  
The user's path, screen by screen, to the goal. **Like:** A route drawn on a map. **In the boutique:** Sign in → Products → Basket → Confirmation.  
⚠️ **Common mistake:** Drawing screens without knowing the path between them.  
💡 **Tip:** Draw the arrows first, then the screens.

**✏️ Wireframe** · *Where: M2*  
Sketch with just boxes, no colours. **Like:** A pencil floor plan of a house. **In the boutique:** Rectangles where the photo and price go.  
⚠️ **Common mistake:** Starting with colours and fonts straight away.  
💡 **Tip:** Grey boxes first: structure is decided before style.

**🖼️ Mockup** · *Where: M2*  
The final drawing, with colours and text. **Like:** The architect's painted drawing. **In the boutique:** Midnight blue and gold in Figma.  
⚠️ **Common mistake:** Showing the mockup as if it were the finished app.  
💡 **Tip:** Always tell testers that it's only a picture.

**👆 Prototype** · *Where: M2*  
A mockup you can tap through like an app. **Like:** A show flat you can walk through. **In the boutique:** Grandma tests it in Figma without help.  
⚠️ **Common mistake:** Spending weeks on the prototype.  
💡 **Tip:** A prototype is for learning fast: hours, not weeks.

**🧑‍💻 UX** · *Where: M2*  
The experience of using the app: whether people understand it, get lost or give up. **Like:** How comfortable a chair is, not just how it looks. **In the boutique:** The 5 UX Laws applied to the basket.  
⚠️ **Common mistake:** Confusing UX with "looking nice".  
💡 **Tip:** Measure UX by how long someone takes to do the main task.

**👉 CTA** · *Where: M4*  
The button for a screen's main action. **Like:** A shop's "Entrance" sign. **In the boutique:** "View basket (2)".  
⚠️ **Common mistake:** Putting three main buttons on the same screen.  
💡 **Tip:** One screen, one main action, with a clear verb.

## Build

**🦸 Front end** · *Where: M4*  
What the user sees and touches (the hero's suit). **Like:** The shop window and counter. **In the boutique:** The React screens.  
⚠️ **Common mistake:** Trusting checks made only on screen.  
💡 **Tip:** The front end helps; the server decides.

**🧪 Back end** · *Where: M5*  
Logic, rules and data on the server (the lab). **Like:** The stockroom and the office behind the shop. **In the boutique:** Supabase.  
⚠️ **Common mistake:** Putting business rules on the customer's phone.  
💡 **Tip:** Prices, stock and permissions always live in the back end.

**📡 API** · *Where: M5*  
The communicator between front end and back end. **Like:** A waiter carrying orders between the room and the kitchen. **In the boutique:** The request "give me the active items".  
⚠️ **Common mistake:** Thinking the API decides on its own what is safe.  
💡 **Tip:** The API only does what the lab allows: GRANT and RLS.

**🧩 Component** · *Where: M4*  
A reusable piece of the screen. **Like:** A LEGO brick you reuse. **In the boutique:** `Basket.jsx`, `Admin.jsx`.  
⚠️ **Common mistake:** Making one giant component that does everything.  
💡 **Tip:** If you can't describe it in one sentence, split it.

**📸 Commit** · *Where: M4*  
A photo of the code at a moment when it works. **Like:** A save point in a game. **In the boutique:** "Product grid with fake data".  
⚠️ **Common mistake:** Making huge commits with the message "changes".  
💡 **Tip:** One commit per change, with a message saying what and why.

**📚 Repository** · *Where: M4*  
The project folder with the full commit history. **Like:** A photo album with every saved version. **In the boutique:** `boutique-leila` on GitHub.  
⚠️ **Common mistake:** Making the repository public with keys inside it.  
💡 **Tip:** Check `.gitignore` before the first `git push`.

**🌿 Git** · *Where: M4*  
A tool that records every version of your code. **Like:** A time machine for your project. **In the boutique:** `git commit` after each feature.  
⚠️ **Common mistake:** Being afraid to experiment in case it breaks.  
💡 **Tip:** Commit when it works; then you can always go back.

**🧾 JSON** · *Where: Step 5*  
A text format for sending data between programs. **Like:** A standard delivery form everyone can read. **In the boutique:** `package.json`; the basket sent to `create_order`.  
⚠️ **Common mistake:** Forgetting the double quotes or leaving a trailing comma.  
💡 **Tip:** Check the JSON in a validator before blaming the code.

**🤖 Coding agent** · *Where: M3, M11*  
An AI that works inside the project: reads, writes, tests and commits. **Like:** A builder who works on site, not just gives advice. **In the boutique:** Claude Code.  
⚠️ **Common mistake:** Letting the agent change everything without looking.  
💡 **Tip:** Always read the list of changes before accepting.

**📋 CLAUDE.md** · *Where: M11*  
The permanent briefing the agent always reads. **Like:** The mission sheet stuck on the wall. **In the boutique:** The boutique's unbreakable rules.  
⚠️ **Common mistake:** Writing it once and never updating it.  
💡 **Tip:** Every repeated AI mistake becomes a new line in CLAUDE.md.

**🌀 Hallucination** · *Where: M11*  
When the AI invents something with complete confidence. **Like:** A colleague who gives a guess in a confident voice. **In the boutique:** A library function that doesn't exist.  
⚠️ **Common mistake:** Believing a function or option exists because the AI mentioned it.  
💡 **Tip:** Check the official documentation or run a test.

**🪙 Token** · *Where: M12*  
A piece of text the AI reads or writes; the unit you pay for. **Like:** The cubic metre on a water bill. **In the boutique:** The cost of each question to the assistant.  
⚠️ **Common mistake:** Pasting huge files for no reason.  
💡 **Tip:** Give only the files that matter; long conversations cost more.

**🧮 Algorithm** · *Where: Training*  
A sequence of unambiguous steps that solves a problem. **Like:** A recipe followed to the letter. **In the boutique:** "Check stock, work out the total, save".  
⚠️ **Common mistake:** Starting to write without knowing the steps.  
💡 **Tip:** Write the steps in plain language before asking for code.

**📦 Variable / constant** · *Where: Training*  
A named box holding a value; a constant doesn't change. **Like:** A labelled box / a sealed box. **In the boutique:** `let itemsInBasket`, `const CURRENCY`.  
⚠️ **Common mistake:** Using `let` for everything, even what never changes.  
💡 **Tip:** Start with `const`; switch to `let` only when you need to.

**🔀 Condition** · *Where: Training*  
A yes-or-no question that decides the path (`if`). **Like:** "If it rains, I take an umbrella". **In the boutique:** "If the order exceeds the stock, warn".  
⚠️ **Common mistake:** Using `=` (store) instead of `===` (compare).  
💡 **Tip:** Read `===` aloud as "is equal to".

**🔁 Loop** · *Where: Training*  
Repeating steps for each item, or while something is true. **Like:** Laying a plate for each person. **In the boutique:** Adding up the price of each item in the basket.  
⚠️ **Common mistake:** A loop that never ends.  
💡 **Tip:** Check what changes on each pass and when it stops.

**🧩 Function** · *Where: Training*  
A named block of code that takes data and returns a result. **Like:** A named recipe. **In the boutique:** `basketTotal(basket, products)`.  
⚠️ **Common mistake:** Functions that do five different things.  
💡 **Tip:** One function, one task, a name that describes it.

**🟨 JavaScript** · *Where: Training*  
The programming language web browsers understand. **Like:** The common language of every browser. **In the boutique:** All the boutique app's code.  
⚠️ **Common mistake:** Thinking you must master it to do vibe coding.  
💡 **Tip:** Being able to read it is enough: the AI writes, you check.

**🟢 Node.js** · *Where: Step 1*  
A program that runs JavaScript outside the browser, on your computer. **Like:** The workshop's engine. **In the boutique:** Creates, tests and builds the app.  
⚠️ **Common mistake:** Installing an old version.  
💡 **Tip:** Install the LTS version and confirm with `node --version`.

**📦 npm** · *Where: Step 1*  
The program that installs the app's parts and runs the project's commands. **Like:** The workshop's parts store and control board. **In the boutique:** `npm install`, `npm run dev`, `npm test`.  
⚠️ **Common mistake:** Installing packages the AI suggested without checking.  
💡 **Tip:** Before installing, check the exact name and how widely it's used.

**⌨️ Terminal** · *Where: Step 1*  
A window where you type text commands to the computer. **Like:** A written conversation with the computer. **In the boutique:** `node --version`.  
⚠️ **Common mistake:** Running copied commands without understanding them.  
💡 **Tip:** Ask the AI to explain the command before you run it.

**🖥️ Console** · *Where: Training*  
A browser window where you type an instruction and see the answer straight away. **Like:** A text conversation with the browser. **In the boutique:** F12 → **Console**.  
⚠️ **Common mistake:** Ignoring the red messages.  
💡 **Tip:** The first red message usually tells you the cause.

**📋 List / object** · *Where: Training*  
Several values in order / information about one thing, each part with a name. **Like:** A shopping list / a record card. **In the boutique:** `['S', 'M', 'L']` / `{ name, price }`.  
⚠️ **Common mistake:** Forgetting that the first position is 0.  
💡 **Tip:** `list[0]` is the first; `list.length - 1` is the last.

**🧰 Framework** · *Where: M3*  
A complete structure for building apps: it brings the parts and the organisation. **Like:** A prefabricated house, with a floor plan. **In the boutique:** Next.js, Flutter.  
⚠️ **Common mistake:** Calling any tool a "framework".  
💡 **Tip:** Library = parts; framework = parts and floor plan.

**⚛️ React** · *Where: M3, Step 6*  
A user-interface library: builds the screens of web apps. **Like:** LEGO bricks for screens. **In the boutique:** `Basket.jsx`.  
⚠️ **Common mistake:** Putting everything into the same `App.jsx` file.  
💡 **Tip:** One component per file, with a clear name.

**🐞 Debugging** · *Where: Training*  
Finding and fixing the cause of a bug, methodically. **Like:** A detective's work. **In the boutique:** Reproduce, read the error, isolate, test a hypothesis.  
⚠️ **Common mistake:** Changing several things at once.  
💡 **Tip:** Change one thing at a time and test.

## Data and security

**🗄️ Database / table** · *Where: M5*  
The information archive / one drawer of that archive. **Like:** A filing cabinet / one drawer. **In the boutique:** The `products` table.  
⚠️ **Common mistake:** Storing the same information in two tables.  
💡 **Tip:** One piece of information, one place; relationships link the rest.

**🧮 SQL** · *Where: M5*  
The language for asking a database for data or changing it. **Like:** Asking the archivist in a precise sentence. **In the boutique:** `select * from products`.  
⚠️ **Common mistake:** Pasting SQL from an old tutorial without reading it.  
💡 **Tip:** Read each block and check the explanation underneath.

**🐘 PostgreSQL** · *Where: M5*  
The database system Supabase runs on. **Like:** The brand of the filing cabinet. **In the boutique:** Every Supabase project is a PostgreSQL database.  
⚠️ **Common mistake:** Thinking it's different from the "SQL" in tutorials.  
💡 **Tip:** PostgreSQL speaks SQL, with a few extensions of its own.

**🔗 Relationship** · *Where: M5*  
A link between cards in different drawers. **Like:** A note on a card saying "see the other drawer". **In the boutique:** An item points to an order and a product.  
⚠️ **Common mistake:** Storing the customer's name on every order.  
💡 **Tip:** Store the customer's `id` and link the tables.

**🏢 BaaS** · *Where: M5*  
A ready-to-use, rented back end. **Like:** Renting a fitted kitchen instead of building one. **In the boutique:** Supabase, Firebase.  
⚠️ **Common mistake:** Thinking the BaaS handles security on its own.  
💡 **Tip:** You still write the rules: GRANT and RLS.

**🚪 GRANT** · *Where: M6*  
Permission that defines which doors exist for each kind of visitor. **Like:** The list of doors each key opens. **In the boutique:** The customer can read orders, but not create them directly.  
⚠️ **Common mistake:** Granting every permission "to make it work".  
💡 **Tip:** Grant only what each role needs; remove the rest.

**🔒 RLS** · *Where: M6*  
Rules that decide, row by row, who can read or change. **Like:** A guard who checks each card against your name. **In the boutique:** Each customer only sees their own orders.  
⚠️ **Common mistake:** Creating a table and forgetting RLS.  
💡 **Tip:** Always prove it with two test accounts.

**🪪 Authentication** · *Where: M6*  
Proving who you are. **Like:** Showing your ID at the door. **In the boutique:** Signing in with the email link.  
⚠️ **Common mistake:** Confusing "who you are" with "what you may do".  
💡 **Tip:** Authentication = ticket; authorisation = the room you may enter.

**🎟️ Authorisation** · *Where: M6*  
Deciding what you are allowed to do once you are in. **Like:** The wristband that says which areas you can enter. **In the boutique:** Only Grandma can change an order's status.  
⚠️ **Common mistake:** Hiding buttons and thinking that protects anything.  
💡 **Tip:** Hiding a button isn't forbidding: the rule lives on the server.

**🛎️ Server function (RPC)** · *Where: M5, Step 7*  
A "counter" that does a whole operation by the rules. **Like:** A shop counter: you ask, the staff do it by the rules. **In the boutique:** `create_order`.  
⚠️ **Common mistake:** Doing the important rules on the phone.  
💡 **Tip:** Anything involving money or stock goes through a server function.

**⚛️ Transaction** · *Where: Step 7*  
A group of operations that runs all or nothing. **Like:** A bank transfer: it goes through whole or not at all. **In the boutique:** Order, items and stock saved together.  
⚠️ **Common mistake:** Saving the order and the stock in separate steps.  
💡 **Tip:** Everything that must happen together goes in one transaction.

**🔁 Idempotency** · *Where: M8*  
Repeating an operation gives the same result as doing it once. **Like:** A lift button: pressing it ten times calls one lift. **In the boutique:** Ten taps, one order.  
⚠️ **Common mistake:** Thinking a double tap "never happens".  
💡 **Tip:** Use a unique key for every important request.

**🔑 Publishable / secret key** · *Where: M6*  
The public key that goes in the app / the secret key that only lives on the server. **Like:** Your shop's address / the safe's combination. **In the boutique:** `sb_publishable_...` / `sb_secret_...`.  
⚠️ **Common mistake:** Putting the secret key in the front end.  
💡 **Tip:** On the phone, only the publishable key.

**🌱 Environment variable** · *Where: M6*  
A value kept outside the code. **Like:** A note kept in a drawer, not written on the wall. **In the boutique:** `VITE_SUPABASE_URL` in `.env.local`.  
⚠️ **Common mistake:** Committing `.env.local`.  
💡 **Tip:** Check that `.gitignore` lists it before the first commit.

**📲 2FA** · *Where: M6*  
A password plus a code, to sign in to an account. **Like:** A key plus a code sent to your phone. **In the boutique:** On for GitHub and Supabase.  
⚠️ **Common mistake:** Turning on 2FA and not saving the recovery codes.  
💡 **Tip:** Keep the codes somewhere other than your phone.

**👤 Account holder** · *Where: M7*  
The person the account belongs to and who answers for it. **Like:** The name on the contract. **In the boutique:** Showriana, on the Claude account: she holds it and operates Claude Code.  
⚠️ **Common mistake:** Opening the account in a minor's name.  
💡 **Tip:** Accounts stay in a responsible adult's name.

**🔑 Least privilege** · *Where: M6*  
Giving each person or key only the permissions it needs. **Like:** The till operator doesn't hold the key to the safe. **In the boutique:** Customers have no door for changing prices.  
⚠️ **Common mistake:** Giving everyone admin access.  
💡 **Tip:** Each person gets only what they need for their job.

**🎫 Login session** · *Where: M6, Step 8*  
The period when you are "signed in" after logging in. **Like:** A festival wristband, valid until it expires. **In the boutique:** Signing in with the magic link.  
⚠️ **Common mistake:** Never tapping Sign out on a shared computer.  
💡 **Tip:** Sessions expire; on shared computers, always sign out.

**🛡️ SECURITY DEFINER** · *Where: Step 7*  
A function that runs with its creator's permissions, not the caller's. **Like:** The person behind the counter who holds the storeroom key. **In the boutique:** `create_order`.  
⚠️ **Common mistake:** Using it without checking who's asking.  
💡 **Tip:** Inside the function, check `auth.uid()` before anything else.

**🔔 Trigger** · *Where: Step 7*  
A rule the database runs by itself when something happens. **Like:** The sensor that switches on the stairwell light. **In the boutique:** Only lets an order's status move forward.  
⚠️ **Common mistake:** Putting overly complex logic into a trigger.  
💡 **Tip:** Keep triggers short, for rules that must never fail.

**🗓️ Exclusion constraint** · *Where: Project lab*  
A database rule that refuses overlapping time ranges. **Like:** A room diary that refuses double bookings. **In the boutique:** The barber project.  
⚠️ **Common mistake:** Relying on the screen to stop double bookings.  
💡 **Tip:** Let the database refuse the overlap.

**🔊 Screen reader** · *Where: M2*  
A program that reads aloud whatever is on the screen. **Like:** Someone reading you the newspaper. **In the boutique:** TalkBack, VoiceOver.  
⚠️ **Common mistake:** Icon-only buttons with no name.  
💡 **Tip:** Give every button a name (`aria-label`) and test with the screen reader.

**🖼️ Alt text** · *Where: M2*  
A description of an image, read out by the screen reader. **Like:** A photo caption. **In the boutique:** "Blue cotton dress".  
⚠️ **Common mistake:** Writing "image" or "photo" as the alt text.  
💡 **Tip:** Describe what matters: "Blue cotton dress".

**♿ WCAG** · *Where: M2*  
The W3C's international accessibility guidelines. **Like:** A building's ramps and handrails. **In the boutique:** 4.5:1 contrast, alt text on photos.  
⚠️ **Common mistake:** Thinking it's only for disabled people.  
💡 **Tip:** Contrast and large text help everyone in the sun.

## Connect to the city

**🏰 Hosting** · *Where: M7*  
The computer where the app lives 24 hours a day. **Like:** Renting the shop premises. **In the boutique:** Cloudflare Workers.  
⚠️ **Common mistake:** Choosing by the lowest price without checking the limits.  
💡 **Tip:** Read the free plan's limits and what happens when you go over.

**🪧 Domain** · *Where: M7*  
The app's address on the internet. **Like:** The shop's street address. **In the boutique:** boutiqueleila.com.  
⚠️ **Common mistake:** Letting the domain expire.  
💡 **Tip:** Turn on auto-renew and add a calendar reminder.

**🔐 HTTPS** · *Where: M7*  
An encrypted connection, with the padlock in the browser. **Like:** A sealed envelope instead of a postcard. **In the boutique:** Free on Cloudflare.  
⚠️ **Common mistake:** Thinking HTTPS makes the app secure.  
💡 **Tip:** HTTPS protects the journey; RLS protects the data.

**🚀 Deploy** · *Where: M7*  
Putting a new version online. **Like:** Opening the doors with the new shop window. **In the boutique:** Each `git push` publishes the app.  
⚠️ **Common mistake:** Publishing without running the tests.  
💡 **Tip:** `npm test` before every deploy.

**✉️ SMTP** · *Where: Step 7*  
The "post office" that sends the app's emails. **Like:** The post office. **In the boutique:** Resend, connected to Supabase.  
⚠️ **Common mistake:** Using Supabase's test email in production.  
💡 **Tip:** For real customers, connect your own email service.

**📞 Webhook** · *Where: M7*  
An automatic notice from one service to another. **Like:** A doorbell another service rings. **In the boutique:** "Order 112 is paid".  
⚠️ **Common mistake:** Trusting any notification that arrives.  
💡 **Tip:** Always check the notification's signature.

**⚙️ Edge Function** · *Where: Payments annex*  
A small program that runs on Supabase's server. **Like:** A small back office on the supplier's premises. **In the boutique:** `stripe-webhook` (payments annex).  
⚠️ **Common mistake:** Putting secrets in the function's code.  
💡 **Tip:** Secrets go in the Edge Function's variables.

**📱 PWA** · *Where: M3*  
A web app you install on the home screen without a store. **Like:** A shop that fits in your pocket, no store needed. **In the boutique:** The boutique's app.  
⚠️ **Common mistake:** Promising that everything works offline.  
💡 **Tip:** Offline, only what was cached works.

**🧾 Manifest** · *Where: M3, Step 9*  
File with the PWA's name, colours and icons. **Like:** The app's ID card. **In the boutique:** `manifest.webmanifest`.  
⚠️ **Common mistake:** Forgetting the icons or the short name.  
💡 **Tip:** Check in Chrome: F12 → Application → Manifest.

**🗃️ Service worker / cache** · *Where: Step 9*  
A program that keeps the app's "shell" on the phone. **Like:** A backpack with the essentials for when there's no signal. **In the boutique:** The app opens offline, but can't order.  
⚠️ **Common mistake:** Forgetting that users keep the old version.  
💡 **Tip:** Show a "New version available" notice with an update button.

**🎭 Maskable icon** · *Where: Step 9*  
An icon with a margin so Android can crop it without cutting the drawing. **Like:** A photo with a border so it can be cropped safely. **In the boutique:** `icon-maskable-512.png`.  
⚠️ **Common mistake:** Using an icon with text near the edges.  
💡 **Tip:** Keep the design inside the central circle.

## Test and grow

**🐞 Bug** · *Where: M8*  
Behaviour different from what was expected. **Like:** A gremlin in the machine. **In the boutique:** Ordering -5 sweaters.  
⚠️ **Common mistake:** Fixing without being able to reproduce the bug.  
💡 **Tip:** Reproduce first, then fix, then test.

**✅ Automated test** · *Where: M8*  
Code that checks other code. **Like:** A smoke detector that checks by itself. **In the boutique:** `npm test`.  
⚠️ **Common mistake:** Writing tests that never fail.  
💡 **Tip:** Break the code on purpose and check that the test fails.

**🧑‍🤝‍🧑 Closed beta** · *Where: M8*  
A version for a small group before launch. **Like:** A dress rehearsal with friends. **In the boutique:** 15 customers for two weeks.  
⚠️ **Common mistake:** Inviting only friends who say it's all great.  
💡 **Tip:** Pick people from your audience and watch them use the app.

**📈 Retention** · *Where: M10*  
Percentage of people who come back to the app. **Like:** Regulars who come back to the shop. **In the boutique:** How many order again after 7 days.  
⚠️ **Common mistake:** Looking only at downloads.  
💡 **Tip:** Measure who comes back after 7 and 30 days.

**🪜 Funnel** · *Where: Step 12*  
The steps to the main action, and how many reach each one. **Like:** A funnel: many go in at the top, fewer come out. **In the boutique:** App opened → item added → order.  
⚠️ **Common mistake:** Measuring too many steps at once.  
💡 **Tip:** Measure 3 to 5 steps of the main path.

**📊 Analytics** · *Where: M10, Step 12*  
Counting what people do in the app, without knowing who they are. **Like:** The counter at the shop door. **In the boutique:** How many open the basket and how many order.  
⚠️ **Common mistake:** Storing emails or names in events.  
💡 **Tip:** Events without personal data; totals are enough.

**📓 Logs / monitoring** · *Where: Step 12*  
The record of what happened / an alarm when something goes wrong. **Like:** The logbook / the smoke alarm. **In the boutique:** Sentry and Supabase logs.  
⚠️ **Common mistake:** Writing passwords or addresses into logs.  
💡 **Tip:** Log what and where; never who, in detail.

**🧪 Unit / integration test** · *Where: M8, Step 10*  
Checks one part on its own / checks several parts working together. **Like:** Tasting an ingredient / tasting the dish. **In the boutique:** `basketTotal()` / a complete order.  
⚠️ **Common mistake:** Testing only parts on their own.  
💡 **Tip:** Always add a test that proves the parts working together.

**🛡️ OWASP Top 10** · *Where: M6*  
A list of the ten most serious risks for web applications, made by an international community. **Like:** The top 10 most common break-ins, so you know what to lock. **In the boutique:** Broken access control → RLS.  
⚠️ **Common mistake:** Trying to memorise all ten risks.  
💡 **Tip:** Ask on every screen: who can see this and who can change it?

**💉 Injection** · *Where: M6*  
User text that the system mistakes for an instruction. **Like:** A note in the suggestion box saying "open the safe". **In the boutique:** Parameters instead of text glued into SQL.  
⚠️ **Common mistake:** Gluing user text into SQL.  
💡 **Tip:** Data always goes in parameters.

**🚦 Rate limiting** · *Where: M6*  
Limiting how many requests someone can make in a given time. **Like:** The bouncer who counts who comes in. **In the boutique:** One magic link per minute.  
⚠️ **Common mistake:** Thinking only banks need this.  
💡 **Tip:** Any public form can be attacked by brute force.

**🧱 CSP** · *Where: M6, Step 10.9*  
A header that tells the browser where the page may load code from and where it may send data. **Like:** The page's guest list. **In the boutique:** `public/_headers`.  
⚠️ **Common mistake:** Fixing a CSP error with `*`.  
💡 **Tip:** Add only the blocked address, only to the right directive.

**🔺 Testing pyramid** · *Where: M8*  
Many small tests, some medium ones, a few big ones. **Like:** Taste the ingredients, then the dishes, finally a whole dinner. **In the boutique:** Vitest → SQL → Playwright.  
⚠️ **Common mistake:** An upside-down pyramid: lots of E2E, few unit tests.  
💡 **Tip:** Many fast tests at the base, few slow ones at the top.

**🤖 Playwright** · *Where: M8, Step 10.7*  
A tool that uses the app in a browser like a person, to test it. **Like:** A robot customer who never gets tired. **In the boutique:** Pick a dress and see the basket.  
⚠️ **Common mistake:** Testing against the real database.  
💡 **Tip:** Always use the test project.

**📏 Code coverage** · *Where: M8, Step 10.8*  
The percentage of code the tests went through. **Like:** The museum rooms the guard has already checked. **In the boutique:** `rules.js` at 100%.  
⚠️ **Common mistake:** Chasing 100%.  
💡 **Tip:** Aim for about 80%, and close to 100% on money and stock rules.

**🏁 Race condition** · *Where: M8, Step 10.3*  
A bug that only appears when two actions happen at the same time. **Like:** Two people paying for the last item at the same till. **In the boutique:** The last-item test.  
⚠️ **Common mistake:** Testing with one person at a time only.  
💡 **Tip:** Simulate two purchases at the same time (Step 10.3).

**🍪 Consent** · *Where: M10*  
The user's permission before storing analytics data. **Like:** Knocking before you come in. **In the boutique:** The notice before PostHog.  
⚠️ **Common mistake:** Switching on analytics before asking.  
💡 **Tip:** Ask first, with a refuse option as easy as accept.

**⚖️ Data protection law** · *Where: M9*  
Law on how personal data is collected and kept; it varies by country (for example, the GDPR in the EU, the LGPD in Brazil, the CCPA in California). **Like:** The rulebook for other people's data. **In the boutique:** The right to delete the account.  
⚠️ **Common mistake:** Thinking the rules don't apply to small apps.  
💡 **Tip:** Collect only what you need and say what for.

**💵 Sales tax / exchange rate** · *Where: M12*  
Tax on what you buy / the price of one currency in another. **Like:** The tax on the receipt / the exchange office rate. **In the boutique:** 20 USD + any local tax; 25 USD converted by the bank.  
⚠️ **Common mistake:** Forgetting taxes and exchange rates in your sums.  
💡 **Tip:** Work out the final price with the taxes and check with an accountant.

**☁️ SaaS** · *Where: M12*  
Software you rent online by subscription instead of installing. **Like:** Renting a car instead of buying one. **In the boutique:** Supabase, Cloudflare and Claude are paid monthly.  
⚠️ **Common mistake:** Charging monthly without giving value every month.  
💡 **Tip:** Every month, the customer must feel it's worth it.

**🔁 Regression test** · *Where: M8*  
Repeating the same tests to confirm nothing has broken. **Like:** Checking your bag before every trip. **In the boutique:** The 10 Tests I Always Run.  
⚠️ **Common mistake:** Only testing the new feature.  
💡 **Tip:** Run all the tests, not just the new ones.

**📆 DAU / MAU** · *Where: M10*  
Different people using the app in a day / in a month. **Like:** Customers who come into the shop today / this month. **In the boutique:** 40 a day, 300 a month.  
⚠️ **Common mistake:** Comparing DAU across apps with different uses.  
💡 **Tip:** Compare yourself with yourself, week by week.

**🪣 Churn** · *Where: M10*  
Percentage of users who give up in a period. **Like:** The hole in the bucket. **In the boutique:** 10 of 200 subscribers cancelled: 5%.  
⚠️ **Common mistake:** Ignoring people who leave quietly.  
💡 **Tip:** Ask people who cancel why, in a single question.

**🎯 Conversion** · *Where: M10*  
Of those who reach a step, how many take the next action. **Like:** People who come into the shop and buy. **In the boutique:** 50 orders from 500 visits: 10%.  
⚠️ **Common mistake:** Measuring only the end of the funnel.  
💡 **Tip:** Measure each step so you know where people drop off.

**🏷️ White label** · *Where: Bonus*  
A product sold under each customer's brand. **Like:** A supermarket's own-brand ice cream made by another factory. **In the boutique:** The boutique app for the florist and the barber.  
⚠️ **Common mistake:** Selling the same app without customising it.  
💡 **Tip:** Make colours, logo and texts easy to swap.

**🧪 End-to-end (E2E) test** · *Where: M8*  
A test that does the whole task as a user would. **Like:** A mystery shopper. **In the boutique:** Sign in, order and see the order.  
⚠️ **Common mistake:** Writing E2E tests for everything.  
💡 **Tip:** Only the main paths: browse, pick, order.

**🏗️ Test environment (staging)** · *Where: Step 7*  
A copy of the real system, with fake data, for rehearsals. **Like:** The dress rehearsal before opening night. **In the boutique:** A second Supabase project.  
⚠️ **Common mistake:** Testing on the real shop's project.  
💡 **Tip:** One project for testing, another for customers.

**🗂️ Migration / rollback** · *Where: Step 7*  
A numbered file with a database change / undoing a change. **Like:** The plans for each building job / undoing the job. **In the boutique:** `…_initial.sql` and its rollback plan.  
⚠️ **Common mistake:** Changing the database by hand in the dashboard.  
💡 **Tip:** Every change is a migration file in Git.

**⚙️ CI/CD** · *Where: Step 11*  
Testing (CI) and publishing (CD) automatically on every push. **Like:** A colleague who checks everything before the shop opens. **In the boutique:** GitHub Actions + publishing on Cloudflare.  
⚠️ **Common mistake:** Ignoring the red and publishing anyway.  
💡 **Tip:** Red in Actions = don't publish.
