// Premium: a one-time, non-consumable in-app purchase (StoreKit 2 / Google Play Billing, via @capgo/native-purchases).
// Everything happens on the device – no server, no account. Same approach as BaZi Academy's premium.js.
// Premium unlocks lessons 7–16 and their quizzes (PLAN.md §3).
import { isNative, platform, plugin } from './cap.js';
import { TEST_BUILD, WEB_BUILD } from './build-flags.js';
import { lang, t } from './i18n.js';

export const PRODUCT_ID = 'fengshui_premium';
// Shown only until the store has answered; the real price comes from App Store / Google Play (launch price €4.99).
export const FALLBACK_PRICE = lang === 'de' ? '4,99 €' : '€4.99';

/** Website version: Premium content is shown as "in the app" instead of a purchase. */
export const WEB = WEB_BUILD;
export const isTestBuild = TEST_BUILD;

const KEY = 'fsa.premium';
const read = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

const Store = plugin('NativePurchases');

let premium = !WEB && (TEST_BUILD || read(KEY, false)); // cached, so the app works offline
let price = FALLBACK_PRICE;
const listeners = new Set();
function setPremium(v) {
  if (TEST_BUILD) v = true;
  if (WEB) v = false;
  if (premium !== v) { premium = v; write(KEY, v); listeners.forEach((f) => f(v)); }
}

export const isPremium = () => premium;
export const onChange = (fn) => listeners.add(fn);
export const getPrice = () => price;
export const storeName = platform === 'ios' ? 'Apple' : platform === 'android' ? 'Google Play' : 'app store';
/** A lesson is open when it is free or Premium is active. */
export const lessonOpen = (lesson) => !lesson.premium || premium;

function owns(purchases) {
  return (purchases || []).some((p) => p.productIdentifier === PRODUCT_ID
    && !p.revocationDate                                             // iOS: refunded purchases are revoked
    && (platform !== 'android' || String(p.purchaseState) === '1')); // Android: 1 = PURCHASED
}

/** Refresh the price and the purchase from the store (called at start-up). */
export async function init() {
  if (!Store) return;
  try {
    const { products } = await Store.getProducts({ productIdentifiers: [PRODUCT_ID], productType: 'inapp' });
    if (products?.[0]?.priceString) price = products[0].priceString;
  } catch { /* store not reachable – keep the fallback price */ }
  try {
    const { purchases } = await Store.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true });
    setPremium(owns(purchases));
  } catch { /* offline – keep the cached state */ }
}

/** Start the purchase. Resolves to 'purchased' | 'pending' | 'cancelled' | 'error:<message>'. */
export async function buy() {
  if (WEB) return 'cancelled';
  if (!Store) {
    // Browser preview only (never in a store build): simulate the purchase so the flow can be tried.
    if (!isNative && confirm(t('Browser preview – simulate buying Premium?'))) { setPremium(true); return 'purchased'; }
    return 'cancelled';
  }
  try {
    const r = await Store.purchaseProduct({ productIdentifier: PRODUCT_ID, productType: 'inapp', quantity: 1 });
    if (platform === 'android' && String(r?.purchaseState) === '2') return 'pending';
    setPremium(true);
    return 'purchased';
  } catch (e) {
    const msg = String(e?.message || e);
    if (/cancel/i.test(msg)) return 'cancelled';
    return 'error:' + msg;
  }
}

/** Restore an earlier purchase (Apple requires this button). Resolves to true if Premium is active afterwards. */
export async function restore() {
  if (!Store) return premium;
  try { await Store.restorePurchases(); } catch { /* fall through to getPurchases */ }
  try {
    const { purchases } = await Store.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true });
    setPremium(owns(purchases));
  } catch { /* keep the state */ }
  return premium;
}
