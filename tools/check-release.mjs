// Checks before publishing the website: the legal pages are complete. Fails on placeholders, warns about the
// borrowed BaZi Academy support address until Feng Shui Academy has its own.
import fs from 'node:fs';
const errors = [], warnings = [];
for (const f of ['docs/impressum.html', 'docs/privacy.html', 'docs/datenschutz.html']) {
  const s = fs.readFileSync(f, 'utf8');
  if (/TODO|XXX|lorem/i.test(s)) errors.push(`${f}: placeholder text`);
  if (!s.includes('NSH Holding GmbH')) errors.push(`${f}: company name missing`);
  if (s.includes('support@baziacademy.app')) warnings.push(`${f}: still uses support@baziacademy.app`);
}
warnings.forEach((w) => console.warn(`warning: ${w}`));
if (errors.length) { errors.forEach((e) => console.error(`error: ${e}`)); process.exit(1); }
console.log('Release check passed');
