import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.mcpichurch.app',
  appName: 'Miracle Chapel of Praise International',
  webDir: 'www',
  // VERIFIED FACTS (Nov 21-22, 2026, from https://mcpichurch.org/
  // via the user's share link https://share.google/FcCA7xPMbNcBHcHtI):
  //
  // - Miracle Chapel of Praise International (MCPI), Urbandale, Iowa.
  // - Motto: "Sharing Christ and Building Believers."
  // - Founded 2015 by Pastor Stanley T. Togba. Mission: to exalt
  //   Jesus and empower people. A house of healing, hope, restoration.
  // - Service times: Sunday Worship 12:30 PM (In-Person & Livestream);
  //   Wednesday Bible Study & Prayer 6:00 PM (In-Person & Online);
  //   Friday Prayer & Deliverance — Time TBD (no time invented).
  // - Ministries: Adults Ministry (Men & Women), Youth & Children
  //   Ministries, Worship & Music Ministries, Outreach & Missions,
  //   Prayer Ministry, Volunteer Opportunities.
  // - Address: 8105 Douglas Ave, Urbandale, IA 50322.
  //   Phone: 515-305-2269. Email: info@mcpichurch.org.
  // - MCPI is a 501(c)(3).
  // - Church CRM lives at https://mcpi.tech — it is a full section
  //   of the app now: the native Member screen (www/member.html)
  //   is its front door, signing in at https://mcpi.tech/login;
  //   no CRM features invented in this app.
  //
  // Start screen: the NATIVE Home screen in www/index.html (local
  // pages built from the verified website content — Home, About,
  // Ministries, Services, Give, Contact, Member). No server.url:
  // the app opens on its own Home screen first, and the live
  // website (https://mcpichurch.org/) and the Member Portal
  // (https://mcpi.tech) are one tap away on every screen.
  // Navigation is allowed only inside MCPI's own two domains.
  allowNavigation: [
    'mcpichurch.org',
    'www.mcpichurch.org',
    'mcpi.tech',
  ],
  android: {
    allowMixedContent: false,
  },
  ios: {
    contentInset: 'always',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#0f2a4a',
      showSpinner: false,
    },
  },
};

export default config;
