# Miracle Chapel of Praise International — Mobile App (native screens)

## What this is

A real mobile app for Miracle Chapel of Praise International (MCPI),
built with [Capacitor](https://capacitorjs.com/) 8.6.2. It is **not**
a new website and it is **not** a copy of the church's member
database. It is a native-feeling app whose Home, About, Ministries,
Services, Give, Contact, and Member screens are built into the app
itself from the church website's own information — so members and
visitors can read about the church, find service times, and contact
MCPI without leaving the app or needing a connection to the website.
The Member screen is the church CRM's front door in the app:
members sign in to the member portal (giving, household profile,
life updates) and staff reach the directory, attendance, care
tasks, and messaging. The live website is one tap away on every
screen, for anyone who wants the full site. Download it from
Google Play and the Apple App Store instead of opening a browser.

- **App name:** Miracle Chapel of Praise International
- **App ID:** `org.mcpichurch.app`
- **Project location:** `~/workspace/mcpi-mobile-app/` (this folder)
- **Capacitor:** 8.6.2 (`@capacitor/core`, `@capacitor/cli`,
  `@capacitor/android`, `@capacitor/ios`)
- **Icon / splash:** navy `#0f2a4a` with gold `#c9a227` cross and
  "MCPI" monogram — a simple generated mark, no photos of people,
  and not a copy of any church logo. Source files:
  `assets/icon.png`, `assets/icon-1024.png`, `assets/splash.png`.
  Generated native icons/splashes are already in `android/` and
  `ios/` (run `npm run assets` to regenerate).

## What the app opens

The app opens on its own native Home screen first. The live sites
are one tap away — the app does not host their content:

| Part | Lives at | What it is |
|---|---|---|
| **Start screen — native Home** | `www/index.html` (in the app) | Home, About, Ministries, Services, Give, Contact — built from the verified website content. This is what the app opens first. |
| **Live website** | https://mcpichurch.org | The church website. "Open live website" button on every screen. |
| **Member Portal (in-app Member tab)** | `www/member.html` → https://mcpi.tech/login | The church CRM as a full app section: members sign in to the portal (giving, household profile, life updates); staff sign in to the directory, attendance, care tasks, and messaging. No CRM features are invented in this app. |

Set in `capacitor.config.ts`:

- No `server.url` — the local `www/` pages are the start screen.
- `allowNavigation` = `mcpichurch.org`, `www.mcpichurch.org`,
  `mcpi.tech` — only MCPI's own two domains. No other site is
  allow-listed.

## Verified facts in the app (Nov 21–22, 2026, from mcpichurch.org)

Everything on the app's screens was verified from the live website
(via the share link https://share.google/FcCA7xPMbNcBHcHtI):

- **Motto:** "Sharing Christ and Building Believers."
- **Founded 2015** by Pastor Stanley T. Togba. Mission: to exalt
  Jesus and empower people. A house of healing, hope, restoration.
- **Service times:** Sunday Worship 12:30 PM (In-Person &
  Livestream); Wednesday Bible Study & Prayer 6:00 PM (In-Person &
  Online); Friday Prayer & Deliverance — **Time TBD** (no time
  invented).
- **Ministries:** Adults Ministry (Men & Women), Youth & Children
  Ministries, Worship & Music Ministries, Outreach & Missions,
  Prayer Ministry, Volunteer Opportunities.
- **Address:** 8105 Douglas Ave, Urbandale, IA 50322.
  **Phone:** 515-305-2269. **Email:** info@mcpichurch.org.
- **MCPI is a 501(c)(3).**

## The native screens

The local files in `www/` are the app's screens. They are copied
into both native projects by `npx cap sync`, so they work in the
app without a website connection. Every screen shares the navy
`#0f2a4a` / gold `#c9a227` styling and has a fixed bottom tab bar
and two buttons at the top: **Open live website** →
`https://mcpichurch.org/` and **Member Sign-In** →
`https://mcpi.tech`.

**Bottom tabs (always visible, local pages — no leaving the app):**
Home (`index.html`) · About (`about.html`) · Ministries
(`ministries.html`) · Services (`services.html`) · Give
(`give.html`) · Contact (`contact.html`) · Member (`member.html`).

- **Home (`index.html`)** — "A Place of Power, Love, and Purpose,"
  the welcome ("We're so glad you're here! …"), the motto, and a
  "Plan Your Visit" box with the three verified service times,
  address, phone, and email, plus links to every other screen.
- **About (`about.html`)** — "Who We Are" in full (founded 2015 by
  Pastor Stanley T. Togba; mission: to exalt Jesus and empower
  people), the motto, and "What to Expect": vibrant worship,
  Bible-based preaching, children's ministry, Prayer Teams, and a
  multicultural, multigenerational community.
- **Ministries (`ministries.html`)** — the six ministries by name
  only: Adults Ministry (Men & Women), Youth & Children Ministries,
  Worship & Music Ministries, Outreach & Missions, Prayer Ministry,
  Volunteer Opportunities. No descriptions, leaders, times, or
  locations were invented.
- **Services (`services.html`)** — the three service times in full
  (Sunday 12:30 PM, Wednesday 6:00 PM, Friday Prayer & Deliverance
  — Time TBD), the "What to Expect" list, and the church address.
- **Give (`give.html`)** — "Generosity That Transforms" in full,
  with all seven scriptures listed, the 501(c)(3) note, and a
  button to the live website to give. No giving amounts or payment
  methods were invented.
- **Contact (`contact.html`)** — address, phone (tap to call),
  email (tap to write), website, the service times, and the
  Member Sign-In note.
- **Member (`member.html`)** — the CRM's front door in the app:
  what the member portal holds (giving, household profile, life
  updates), the staff sign-in note, and a Sign In button to
  https://mcpi.tech/login.

**External links on every screen are only** `https://mcpichurch.org/`,
`https://mcpi.tech`, `mailto:info@mcpichurch.org`, and
`tel:+15153052269`. **No sub-page slugs were invented** (`/about`,
`/give`, `/ministries`, etc. are not linked) — the live website is
reached at its home page, where the real sections live.

## What is NOT in this app

- **No member PII.** No member names, emails, phone numbers, or
  rosters are bundled in this project. The only contact details in
  it are the public ones above (address, phone, public email).
- **No invented content.** No ministry descriptions, leaders,
  meeting times, or locations, no fees or giving amounts, no event
  dates, and no schedules beyond the verified service times are
  written into the app. Anything not on the website is left out,
  and the live website is linked for the rest.
- **No photos of people.** The icon and splash are a generated
  cross + "MCPI" monogram.
- **No signing keys.** No Android keystore, no Apple distribution
  certificate, no passwords. Those are created only by Cyrus in his
  own Play / App Store Connect accounts (see below). Never put a
  keystore or certificate in this folder or share one by chat/email.

## What was verified here — and what was NOT built here

Verified in this Linux VM (Nov 22, 2026):

- `npx cap add android` and `npx cap add ios` — both native
  projects generated.
- `capacitor-assets generate` — icons + splash for Android (87
  files) and iOS (10 files), plus 7 PWA icons.
- `npx cap sync` — clean, no errors; the native Home screen is
  copied into `android/app/src/main/assets/public/index.html` and
  `ios/App/App/public/index.html`; both native
  `capacitor.config.json` files show app ID `org.mcpichurch.app`,
  no `server.url` (local start), and both MCPI domains in
  `allowNavigation`.
- **Native-screen upgrade (Nov 22, 2026):** the single hub page
  was replaced with six local screens (`index.html`, `about.html`,
  `ministries.html`, `services.html`, `give.html`, `contact.html`)
  plus a shared `styles.css`, and `server.url` was removed from
  `capacitor.config.ts` so the app opens on its own Home screen.
  `npx cap sync` re-run clean; all six pages and `styles.css` are
  confirmed copied into both `android/app/src/main/assets/public/`
  and `ios/App/App/public/`, and both native config files show no
  `server` key at all.
- **Member Portal / CRM app section (Nov 27, 2026):** the CRM
  became a full app section — a native Member screen
  (`www/member.html`) joined the bottom tab bar on every screen,
  and the Member Sign-In buttons and Home tile now open it first;
  it signs in to the CRM at https://mcpi.tech/login. `npx cap sync`
  re-run clean; all seven pages and `styles.css` confirmed copied
  into both native projects.
- Checked the app for bundled member data, keystores, and invented
  links — none found. All external links are only
  `https://mcpichurch.org/`, `https://mcpi.tech`,
  `mailto:info@mcpichurch.org`, and `tel:+15153052269`.

One environment note: `npm install` failed in this VM with an
`EPERM: chown` error from npm (a sandbox restriction, not a problem
with the project). The identical dependency set was already
installed for the sibling BYA wrapper
(`~/workspace/bya-mobile-app/`, same Capacitor 8.6.2 versions), so
its `node_modules` and `package-lock.json` (lock name corrected to
`mcpi-mobile-app`) were reused here, and `cap` 8.6.2 runs cleanly.
On Cyrus's own computer `npm install` should work normally; if it
does not, `npm run sync` still works with the bundled
`node_modules`.

**NOT built here, and not claimed:**

- No Android debug or release build was run here — this VM has **no
  Java, no Android SDK, and no Gradle**. There is **no APK, AAB, or
  IPA in this folder**.
- No iOS build was run here — iOS builds need a **Mac with Xcode**,
  which this Linux VM does not have.
- No signed release exists. Signing happens only on Cyrus's own
  machine/accounts, in the steps below.
- Nothing has been submitted to Google Play or the App Store, and
  no GitHub repo was created for this project.

## How Cyrus builds and submits it — plain-English steps

You already have both accounts, so there are no new account fees:
a Google Play developer account and an Apple App Store Connect
account (confirmed Nov 20, 2026). Keep the signing keys you create
**only on your own computer** and back them up — if an Android
upload key is lost, Google Play cannot recover it.

### First, on any computer: get the project

1. Copy this whole `mcpi-mobile-app` folder to your computer
   (the one with Android Studio / Xcode, below).
2. In the folder, run `npm install`, then `npm run sync`.
3. Open https://mcpichurch.org and https://mcpi.tech in a browser
   and confirm both load — the app opens those live sites.

### Android — release AAB for Google Play

You need: a Windows/Mac/Linux computer with **Android Studio**
installed (free from Google), and your Google Play developer account.

1. In the project folder, run `npm run sync`, then
   `npm run open:android` — Android Studio opens the `android/`
   folder.
2. In Android Studio, let it finish syncing Gradle (first run
   downloads the Android SDK — allow it, it takes a while).
3. Plug in an Android phone or start an emulator, press Run, and
   test the app: the native Home screen loads first, all seven tabs
   switch screens without leaving the app, "Open live website"
   opens mcpichurch.org, and the Member tab opens the member portal
   sign-in at mcpi.tech.
4. **Signing (your step, first time only):** in Android Studio go
   to **Build → Generate Signed App Bundle / APK → Android App
   Bundle**. Choose **Create new** keystore: pick a folder on your
   computer (not in this project), set a keystore password and a
   key password, and **write both passwords down somewhere safe**.
   This keystore signs every future MCPI update — keep the file and
   the passwords.
5. Choose **release** as the build variant, finish the build, and
   find the `.aab` file (Android Studio shows its location).
6. Go to **Google Play Console → your app (create it if needed,
   package name `org.mcpichurch.app`) → Production →
   Create new release**, upload the `.aab`, fill in the store
   listing (see `STORE_LISTING.md` — description, screenshots from
   your phone, icon — the icon is already in the app), and submit
   for review.
7. Google reviews the app (usually a few days). Fix anything they
   ask for, re-upload, and it goes live when they approve it.

### iPhone — IPA for App Store Connect

You need: a **Mac with Xcode** installed (free from Apple), and
your Apple App Store Connect account. iPhone apps cannot be built
on Windows or Linux.

1. In the project folder, run `npm run sync`, then
   `npm run open:ios` — Xcode opens the `ios/App/` project.
2. In Xcode, select the **App** target → **Signing & Capabilities**,
   tick **Automatically manage signing**, and choose your Apple
   developer **Team** (the team on your App Store Connect account).
   Xcode creates the signing certificate for you — you do not create
   one by hand.
3. Pick your iPhone (or a simulator) as the run destination, press
   Run, and test the same way as Android: native Home first, seven
   tabs, "Open live website," and the Member tab's portal sign-in.
4. When it works, choose **Product → Archive**. When the archive
   finishes, the Organizer opens — click **Distribute App →
   App Store Connect → Upload**. Xcode uploads the build to your
   App Store Connect account.
5. Go to **App Store Connect → your MCPI app (create it if needed,
   Bundle ID `org.mcpichurch.app`) → TestFlight / App Store**,
   pick the uploaded build, fill in the listing (see
   `STORE_LISTING.md` — description, screenshots, age rating,
   privacy answers), and submit for review.
6. Apple reviews the app (usually a few days, and they may ask
   questions — answer in App Store Connect). It goes live when they
   approve it.

### ⚠️ Honest Apple note — approval is not guaranteed

Apple sometimes rejects apps that are only a website in a shell
(App Store Review Guideline 4.2, "Minimum Functionality"). This app
is stronger than that now: its Home, About, Ministries, Services,
Give, Contact, and Member screens are built into the app and work without
the website, with the live site one tap away. That is a real
improvement for Guideline 4.2, but it is still not a guarantee —
Apple may still ask for more native function. If Apple asks, the
next step is adding more native function — for example push
notifications for service reminders — and then resubmitting. Do
not treat submission as a guarantee of approval, and do not pay
anyone who promises it.

### After approval

- Members download it from Google Play / the App Store and use the
  in-app screens, the live website, and the Member Portal.
- For every later update: change the website (no app update needed
  for website content), or if the in-app screens themselves change,
  edit the files in `www/`, bump the version in `package.json` /
  `android/app/build.gradle` / Xcode, run `npm run sync`, and
  repeat the release steps above with the **same** keystore
  (Android) and team (iPhone).

## Open items before submission

1. **Privacy policy URL** — both stores require one. The app itself
   collects no data, but the website/CRM privacy handling must be
   confirmed and a policy page published (see `STORE_LISTING.md`).
2. **Screenshots** — phone screenshots of Home, Visit, Ministries,
   and Member, taken on a real phone after the first test
   build (see `STORE_LISTING.md`).
3. **Friday Prayer & Deliverance time** — listed as "Time TBD" in
   the app, matching the website. If the church sets a time, update
   it in `www/index.html`, `www/services.html`, and
   `www/contact.html`, then re-sync and release an app update so
   the in-app screens match.

## Files in this project

- `capacitor.config.ts` — app ID, allowed domains, no `server.url`
  (local start), with the verified facts commented in the file.
- `www/index.html` — native Home screen.
- `www/about.html` — About screen (Who We Are, What to Expect).
- `www/ministries.html` — Ministries screen (six ministries, names only).
- `www/services.html` — Service Times screen.
- `www/give.html` — Give screen (Generosity, scriptures).
- `www/contact.html` — Contact screen.
- `www/member.html` — Member Portal screen (CRM front door: portal
  contents, staff note, Sign In to https://mcpi.tech/login).
- `www/styles.css` — shared navy/gold styling for all seven screens.
- `www/manifest.json` — PWA manifest (background `#0f2a4a`).
- `assets/icon.png`, `assets/icon-1024.png`, `assets/splash.png` —
  source icon/splash (generated cross + MCPI monogram).
- `icons/` — generated PWA icons.
- `android/` — Android native project (Gradle).
- `ios/` — iOS native project (Xcode).
- `package.json` — Capacitor 8.6.2, scripts (`sync`,
  `open:android`, `open:ios`, `assets`).
- `STORE_LISTING.md` — store-listing draft (description, keywords,
  open items).
