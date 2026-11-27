# GROK.md — MCPI Mobile App (for Grok / future builders)

## What this is

Miracle Chapel of Praise International (MCPI) mobile app, built with
**Capacitor 8.6.2**. App ID `org.mcpichurch.app`, app name
"Miracle Chapel of Praise International". It is a real mobile app, not
just a website in a shell: its screens are built into the app from the
church website's own verified content, and the church CRM is a full
app section (the Member tab).

## Structure

- `www/` — the app's screens (local HTML, no network needed to read):
  `index.html` (Home), `about.html`, `ministries.html`,
  `services.html`, `give.html`, `contact.html`, `member.html`
  (Member Portal — the CRM's front door), plus `styles.css` and
  `manifest.json`. The bottom tab bar lives on every screen.
- `capacitor.config.ts` — app ID, `allowNavigation` for
  `mcpichurch.org` / `www.mcpichurch.org` / `mcpi.tech` only. No
  `server.url` — the app opens on its own native Home screen.
- `android/` — Android native project (Gradle). `ios/` — iOS native
  project (Xcode).
- `README.md` — full project docs (verified facts, build + submit
  steps, open items). `STORE_LISTING.md` — store-listing draft.
  `PRIVACY_POLICY.md` — privacy-policy draft (NOT yet published).

## Design

Navy `#0f2a4a` (backgrounds, icon), darker navy `#0a1f38` (tab bar),
mid navy `#163a63` (cards), gold `#c9a227` (accents, buttons). Icon
and splash are a generated navy/gold cross + "MCPI" monogram — no
photos of people, not a copy of any church logo.

## The CRM (Member Portal)

The church CRM lives at https://mcpi.tech (login:
https://mcpi.tech/login). The app's Member screen (`www/member.html`)
is its front door: members sign in to the portal — giving, household
profile, life updates. Church staff sign in at the same place —
directory, attendance, care tasks, messaging. The CRM itself is a
separate system (hosted on the church's VPS); this repo holds only
the mobile app that opens it. Do not invent CRM features, member
data, or credentials. No member PII is bundled in this repo.

## Verified facts (from mcpichurch.org, Nov 21–22, 2026)

- MCPI, Urbandale, Iowa. Motto: "Sharing Christ and Building
  Believers." Founded 2015 by Pastor Stanley T. Togba. Mission: to
  exalt Jesus and empower people. A house of healing, hope,
  restoration. MCPI is a 501(c)(3).
- Sunday Worship 12:30 PM (In-Person & Livestream); Wednesday Bible
  Study & Prayer 6:00 PM (In-Person & Online); Friday Prayer &
  Deliverance — Time TBD (no time invented).
- Ministries: Adults Ministry (Men & Women), Youth & Children
  Ministries, Worship & Music Ministries, Outreach & Missions,
  Prayer Ministry, Volunteer Opportunities.
- Address: 8105 Douglas Ave, Urbandale, IA 50322. Phone:
  515-305-2269. Email: info@mcpichurch.org.

## Build & run

```sh
npm install
npm run sync          # copies www/ into android/ and ios/
npm run open:android  # Android Studio (needs JDK + Android SDK)
npm run open:ios      # Xcode (Mac only)
```

## Files NOT in this repo (binary — re-add from the original project)

- Icon/splash source images: `assets/icon.png`,
  `assets/icon-1024.png`, `assets/splash.png`. Copy them into
  `assets/`, then run `npm run assets` to regenerate the native
  icons/splashes in `android/` and `ios/`.
- `android/gradle/wrapper/gradle-wrapper.jar` — open `android/` in
  Android Studio (it supplies Gradle), or copy the jar from the
  original project if you need `./gradlew`.

## Open items before store submission

1. Publish the privacy policy at https://mcpichurch.org/privacy-policy/
   (draft in `PRIVACY_POLICY.md`; confirm the 5 flagged facts first).
2. Take phone screenshots of Home, Services, Ministries, and Member
   on a real phone after the first test build.
3. Friday Prayer & Deliverance time is "Time TBD" — update it in
   `www/index.html`, `www/services.html`, and `www/contact.html` if
   the church sets a time.
4. Signing keys are created only by the owner, on his own machines —
   never commit a keystore, certificate, or password to this repo.
