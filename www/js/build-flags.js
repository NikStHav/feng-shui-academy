// Build-time flags.
// WEB_BUILD: set by tools/build-site.mjs for the web version (service worker, legal links; Premium points to the apps).
// TEST_BUILD: set by the Android workflow only for the debug test APK (Premium unlocked for testing) and reset before
// the store release is built. Keep both false in the repository (a unit test enforces this).
export const WEB_BUILD = false;
export const TEST_BUILD = false;
export const BUILD = 'local';
