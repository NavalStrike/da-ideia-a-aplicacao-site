# Tech sheets: tools and prices

Tools, plans and prices for each mission. Prices change: always check the official website before paying.

[← Back to the start](./)

## Mission 2 tech sheet: tools and prices

| Tool | Price | What for |
|---|---|---|
| [Figma](https://www.figma.com/pricing) Starter | Free (3 team files, unlimited drafts) | Wireframes, mockups, prototypes. Industry standard |
| Figma Professional | paid, per seat | Only once you have a team |
| Penpot | Free, open source | Figma alternative with no limits |
| Canva | Free / Pro | Logo, icon and marketing images |
| Material Design 3 and Apple HIG | Free | Official design rules for Android and iOS |

## Mission 4 tech sheet: tools and prices

| Framework | Produces | Cost | Note |
|---|---|---|---|
| React (Vite / Next.js) | Web and PWA | Free | Largest community; it is what Lovable generates |
| React Native + [Expo](https://expo.dev/pricing) | Android + iOS (+ web) | Free; cloud builds free with a monthly limit; Starter paid | Builds for iPhone without needing a Mac |
| Flutter | Android + iOS + web | Free | The base of FlutterFlow |
| Kotlin / Swift | Android only / iOS only | Free (iOS requires a Mac) | The "palace": two apps to maintain |

React is a user-interface **library**: it builds the screens. Next.js, React Native with Expo and Flutter work as **frameworks**: they also bring page organisation, navigation and the app build.

Free components: shadcn/ui and Tailwind CSS (web), React Native Paper (Expo). Free tools: VS Code, Git + GitHub, Expo Go (test on your phone in seconds).

## Mission 5 tech sheet: tools and prices

| Platform | Database | Free tier includes | First paid plan |
|---|---|---|---|
| [Supabase](https://supabase.com/pricing) (recommended) | PostgreSQL (SQL) | 500 MB database, 50,000 monthly active users, 1 GB of files, 2 projects | Pro (paid): 8 GB, 100,000 monthly active users, spend cap on by default |
| [Firebase](https://firebase.google.com/pricing) | Firestore (NoSQL) | 1 GiB, 50,000 reads/day, 20,000 writes/day | Blaze: pay for what goes over the free tier; Cloud Storage requires Blaze since February 2026 |
| Appwrite / PocketBase | Various | Open source, self-hosted | paid VPS |

Watch out: free Supabase projects are paused when they have little activity over 7 days (paid ones are not) and can be restored for up to 1 year; a custom domain on the API is a paid extra. In Firebase every read counts: one badly built screen multiplies the bill. Always switch on **RLS** (see Mission 6) and never put a secret key (`sb_secret_...` or the old `service_role`) inside the app.

## Mission 7 tech sheet: tools and prices

| Service | Recommendation | Price | Watch out |
|---|---|---|---|
| Web hosting | [Cloudflare Workers](https://workers.cloudflare.com) (static assets; the recommended successor to Cloudflare Pages) | Free; requests for static files are not billed | Vercel Hobby is for non-commercial use only; an app that makes money needs the paid Pro plan |
| Domain | .com (Cloudflare Registrar, Namecheap) | ~10–15 USD/year (approximate) | Needed for professional email and for the stores |
| Automatic emails | Resend, Brevo | Free plans with limits | Set up SPF/DKIM so you don't land in spam |
| Push notifications | Firebase Cloud Messaging, OneSignal, Expo Notifications | Free | Works with Supabase |
| Payments | Stripe, PayPal or the most widely used local gateway in your country | Fee per payment | Requires identity verification and often a registered business; check availability in your country |
| Analytics | Google/Firebase Analytics, PostHog | Free | Pick one |
