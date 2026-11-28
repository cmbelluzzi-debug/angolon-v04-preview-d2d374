/* ANGOLON — SITE CONFIGURATION (edit this file only; NO secrets, passwords or API keys belong here)
   Every external URL, domain, date and contact detail lives here so the site can move between
   learn.angoloniskola.hu, angolon.ai or a local folder without rebuilding anything.
   Values marked "TO CONFIRM" are deliberately empty until Chris verifies them. */
window.ANGOLON_CONFIG = {
  version: "unified-v04-2026-11-28",
  // Where the site is deployed. Only used for canonical links/documentation; all internal links are relative.
  primaryDomain: "https://learn.angoloniskola.hu",
  futureDomains: ["https://learn.angolon.ai", "https://angolon.ai"],   // options only — not purchased, not verified
  defaultLanguage: "hu",            // parents in Hungary land in Hungarian; learners can switch to EN at any time

  external: {
    mainSite: "https://angoloniskola.hu/",
    // The existing learning hub. Earlier projects stay reachable there.
    learnHub: "https://learn.angoloniskola.hu/",
    // Angolon Words: live app (keeps each user's existing vocabulary in their browser on angoloniskola.hu).
    wordsLive: "https://angoloniskola.hu/words/",
    // The same Angolon Words app, deployed inside this site (recovered public frontend, unchanged + import bridge).
    wordsApp: "words/app/index.html",
    // Adventure Portal is a hosted app (Next.js build on chatgpt.site). Kept as the working external link.
    adventurePortal: "https://belluzzi-adventure-generator.cm-belluzzi.chatgpt.site/",
    registration: "https://angoloniskola.hu/kapcsolat/",       // existing WordPress contact/registration form
    flowpointRegistration: "https://angoloniskola.hu/flowpoint/", // existing FlowPoint registration form
    campPage: "https://angoloniskola.hu/tabor/",
    // Confirmed by Chris (pass 3 brief, 2026-11-28)
    facebook: "https://www.facebook.com/share/1FKAnd1ruK/?mibextid=wwXIfr",
    methodologyVideo: "https://www.facebook.com/share/v/1A9MS1N2Rx/?mibextid=wwXIfr",
    flowpointFacebook: "https://www.facebook.com/share/1CSHcoLpX9/?mibextid=wwXIfr",
    flowpointSite: "https://flowpointclub.hu",
    primeKidsSite: "https://primeschool.hu",
    bambuAcademy: "https://bambulab.com/en/academy",
    bambuStudio: "https://bambulab.com/en/download/studio",
    // Public preview builds of TITAN Awakens (GitHub Pages previews, not production)
    titanAwakensLatest: "https://cmbelluzzi-debug.github.io/titan-awakens-b007t-preview-in1o9/",
    titanAwakensPrevious: "https://cmbelluzzi-debug.github.io/titan-awakens-b007s-preview-t8wor2w6/",
    // Existing Prime 5–8 classroom system (V3.7.5, live). Contains a class roster, so it is linked as a
    // teacher-led tool and NOT copied into this public package. Recommended: protect it with a login.
    primeClassroom: "https://learn.angoloniskola.hu/prototypes/7-8/",
    // Three-tier Prime Portal (Node/SQLite). Set when it is deployed behind real authentication.
    primePortal: null,               // TO CONFIRM — never point this at the private admin dashboard
    // Optional AI backend for TITAN. Leave null: TITAN then uses scripted guidance only (no costs, no keys).
    titanAiEndpoint: null
  },

  // Press and media (About me → In the media). Links only; nothing is embedded from third-party sites.
  press: {
    newspaperFlip: "https://fliphtml5.com/gqdzs/TVU_2026_10/",
    newspaperArchive: "https://www.torokbalint.hu/app/cms/TorokbalintApp/index?id=410",
    rtlFokusz: "https://rtl.hu/fokusz/2026/07/04/amerikai-egyesult-allamok-julius-4-globalis-hatas-vilaghatalom",
    // The English translation is shown as a reading page. Set to true once republication permission is confirmed.
    articlePermissionConfirmed: false
  },

  media: {
    // "The Seven" video (Create & stories, Media). Remuxed from Chris's .MOV without re-encoding (h264 910x512, 100 s).
    sevenVideo: "shared/media/the-seven.mp4",
    sevenPoster: "shared/media/the-seven-poster.jpg",
    // Photos with identifiable children are NOT in the site. After written parental permission, copy them from
    // media-permission-needed/ into site/shared/media/permission/ and set this to true.
    childPhotosApproved: false
  },

  contact: {
    // Taken from the current public contact page (angoloniskola.hu/kapcsolat, read 2026-11-28). Change here if needed.
    email: "cm.belluzzi@gmail.com",
    phone: "+36 20 288 1945",
    flowpointEmail: "myflowpoint@gmail.com",
    address: null        // TO CONFIRM — deliberately not published until verified
  },

  camps: {
    // Edit every year. Leave empty to show "dates coming soon".
    year: 2027,
    sessions: [],        // e.g. { id:"summer-1", start:"2027-07-05", end:"2027-07-09", place_en:"Location to be confirmed", place_hu:"A helyszín egyeztetés alatt" }
    note_en: "Camps can take place at the school, at our home base or at other suitable places. Locations are confirmed on registration.",
    note_hu: "A táborok helyszíne lehet az iskola, az otthoni bázisunk vagy más alkalmas helyszín. A pontos helyszínt jelentkezéskor egyeztetjük."
  },

  fundraiser: {
    raisedHUF: 237000,
    printer: "Bambu Lab P1S Combo",
    status_en: "Raised at the Prime Kids school bake sale. Printer purchase status: to be confirmed.",
    status_hu: "A Prime Kids iskolai süteményvásáron gyűlt össze. A nyomtató beszerzésének állapota: egyeztetés alatt."
  },

  flowpoint: {
    donationInfo: null,  // TO CONFIRM — donation details are not published until verified
    address: null        // TO CONFIRM
  }
};
