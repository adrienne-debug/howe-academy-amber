// ── PER-FAMILY DEPLOYMENT CONFIG — AMBER (MBLEx study copy) ──────────────────
// This is the ONLY file that differs from the main howe-academy codebase.
// Brand stays "Howe Academy"; this file tells the app WHICH copy it is:
// its own Firebase project and the starting roster.
//
// Amber is an adult studying for the MBLEx (massage licensing exam). She is the
// one learner on the roster AND the only grown-up, so she uses the Mom switch
// herself when she adds cards.
//
// The roster below is only the FIRST-BOOT default — once names are saved in
// Settings ▸ Family, the app reads settings/family from her database instead.
//
// The firebase block below is the web config of Amber's OWN Firebase project
// (howe-academy-amber, made 2026-12-08). Because a firebase block is present the
// app never falls back to the Howe family's database.
window.HA_FAMILY = {
  familyId: "amber",            // lowercase letters only; never change it later (it prefixes what her devices save)
  familyName: "Amber",          // header line; reads "The <Name> Family" only if this ends in "Family"
  // no sitterName → the sitter tab is hidden
  windowText: "Study time",     // first-boot banner; real hours are set in-app

  firebase: {
    apiKey:            "AIzaSyBcVELbFId6WA2W0_z97PFPVUhlsw6bkJk",
    authDomain:        "howe-academy-amber.firebaseapp.com",
    databaseURL:       "https://howe-academy-amber-default-rtdb.firebaseio.com",
    projectId:         "howe-academy-amber",
    storageBucket:     "howe-academy-amber.firebasestorage.app",
    messagingSenderId: "481097050908",
    appId:             "1:481097050908:web:f2f45658161e8c02c7e8d9"
  },

  roster: [
    {id:"amber", name:"Amber", color:"#2d5a3d", badge:"#dcfce7", schoolAge:true}
  ]
};
