// The phone apps: build flags, app ID and the Premium product, so a test build can never reach the stores.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('build flags are off in the repository', () => {
  const f = read('www/js/build-flags.js');
  assert.match(f, /export const WEB_BUILD = false;/);
  assert.match(f, /export const TEST_BUILD = false;/);
  assert.match(f, /export const BUILD = 'local';/);
});

test('app ID and Premium product match PLAN.md', () => {
  assert.equal(JSON.parse(read('capacitor.config.json')).appId, 'app.fengshuiacademy');
  assert.match(read('android/app/build.gradle'), /applicationId "app\.fengshuiacademy"/);
  assert.match(read('ios/App/App.xcodeproj/project.pbxproj'), /PRODUCT_BUNDLE_IDENTIFIER = app\.fengshuiacademy;/);
  assert.match(read('www/js/premium.js'), /PRODUCT_ID = 'fengshui_premium'/);
});

test('the Capacitor bridge is loaded before the app', () => {
  const html = read('www/index.html');
  assert.ok(html.indexOf('js/vendor/capacitor.js') > 0 && html.indexOf('js/vendor/capacitor.js') < html.indexOf('js/app.js'));
});
