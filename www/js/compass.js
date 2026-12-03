// Phone compass for measuring the facing direction, from the browser's device orientation events (they work in the
// Capacitor WebView as well, so no native plugin is needed for now; see PLAN.md §6).
//   iOS:     'deviceorientation' with webkitCompassHeading (degrees from magnetic north); needs a permission request
//            started by a tap
//   Android: 'deviceorientationabsolute', heading = 360 − alpha
// Readings are averaged on the circle over the last few seconds; a large spread means interference (metal nearby).
// Feng shui uses the magnetic compass, so the reading is not corrected for declination.

const mod = (a, n) => ((a % n) + n) % n;

/** Circular mean and spread (degrees) of a list of headings. Pure, unit tested. */
export function circularStats(headings) {
  if (!headings.length) return null;
  let x = 0, y = 0;
  for (const h of headings) { x += Math.cos(h * Math.PI / 180); y += Math.sin(h * Math.PI / 180); }
  x /= headings.length; y /= headings.length;
  const r = Math.hypot(x, y);
  const mean = mod(Math.atan2(y, x) * 180 / Math.PI, 360);
  const spread = r >= 1 ? 0 : Math.sqrt(-2 * Math.log(r)) * 180 / Math.PI; // circular standard deviation
  return { mean, spread };
}

/** Heading in degrees from an orientation event, or null if the event has none. */
export function headingFrom(e) {
  if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) return mod(e.webkitCompassHeading, 360);
  if (e.absolute && typeof e.alpha === 'number') return mod(360 - e.alpha, 360);
  return null;
}

export const compassAvailable = () => typeof window !== 'undefined' && ('ondeviceorientationabsolute' in window || 'ondeviceorientation' in window);

/**
 * Start listening. onReading({ heading, mean, spread, samples }) is called for every event.
 * Must be called from a tap (iOS asks for permission). Returns a stop() function, or throws an Error with
 * message 'denied' or 'unavailable'.
 */
export async function startCompass(onReading, windowMs = 3000) {
  if (!compassAvailable()) throw new Error('unavailable');
  const DOE = window.DeviceOrientationEvent;
  if (DOE && typeof DOE.requestPermission === 'function') {
    const r = await DOE.requestPermission();
    if (r !== 'granted') throw new Error('denied');
  }
  const samples = [];
  const handler = (e) => {
    const h = headingFrom(e);
    if (h === null) return;
    const now = Date.now();
    samples.push([now, h]);
    while (samples.length && samples[0][0] < now - windowMs) samples.shift();
    const st = circularStats(samples.map((s) => s[1]));
    onReading({ heading: h, mean: st.mean, spread: st.spread, samples: samples.length });
  };
  const type = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
  window.addEventListener(type, handler);
  return () => window.removeEventListener(type, handler);
}
