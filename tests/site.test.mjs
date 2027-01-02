import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../manifest.webmanifest', import.meta.url), 'utf8'));
const serviceWorker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');

test('homepage exposes semantic navigation and primary discovery controls', () => {
  assert.match(html, /<nav[\s>]/i);
  assert.match(html, /id="search-input"/);
  assert.match(html, /id="category-grid"/);
  assert.match(html, /id="language-switcher"/);
  assert.ok(html.includes('assets/brand/smart-lebanon-mark.svg'));
  assert.match(html, /id="menu-toggle"/);
});

test('all three launch languages are represented and switchable', () => {
  for (const locale of ['ar', 'en', 'fr']) assert.match(app, new RegExp(`\\b${locale}:`));
  assert.match(app, /document\.documentElement\.dir/);
  assert.match(app, /document\.documentElement\.lang/);
});

test('search filters editorial guide cards and public listings use the same-origin API', () => {
  assert.match(app, /\.addEventListener\(['"]input['"]/);
  assert.match(html, /data-search/);
  assert.match(html, /id="published-grid"/);
  assert.match(app, /fetch\(['"]\/api\/content['"]/);
  assert.doesNotMatch(app, /fetch\(['"]https?:\/\//);
});

test('no invented real-world listings, contact channels, or backend credentials', () => {
  assert.match(html, /class="[^"]*demo-content/i);
  assert.doesNotMatch(html + app, /api[_-]?key\s*[:=]|secret\s*[:=]|password\s*[:=]|wa\.me\//i);
});

test('every translation key used by the page exists in Arabic, English, and French', () => {
  const match = app.match(/const translations = (\{[\s\S]*?\n\});/);
  assert.ok(match, 'translation dictionary is present');
  const dictionaries = vm.runInNewContext(`(${match[1]})`);
  const keys = [
    ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-i18n-placeholder="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-i18n-aria="([^"]+)"/g)].map((m) => m[1]),
  ];
  for (const locale of ['ar', 'en', 'fr']) {
    for (const key of keys) assert.ok(dictionaries[locale][key] !== undefined, `${locale} missing ${key}`);
  }
});

test('all project operating skills are included and the core skill set is present', async () => {
  const skillDirs = await readdir(new URL('../.agents/skills/', import.meta.url));
  assert.equal(skillDirs.length, 27);
  const required = [
    'smart-security-governance',
    'smart-research-sourcing',
    'smart-data-quality',
    'smart-financial-calculations',
    'smart-agent-bot-workflows',
    'smart-api-integration',
    'smart-playwright-qa',
  ];
  for (const dir of skillDirs) {
    const skill = await readFile(new URL(`../.agents/skills/${dir}/SKILL.md`, import.meta.url), 'utf8');
    assert.match(skill, /^---\nname:/);
    assert.ok(skill.length > 500, `${dir} should contain actionable instructions`);
  }
  for (const dir of required) assert.ok(skillDirs.includes(dir), `missing core skill: ${dir}`);
});

test('PWA installation is wired with a valid standalone manifest and offline shell', () => {
  assert.match(html, /rel="manifest" href="manifest\.webmanifest"/);
  assert.match(html, /id="install-app"/);
  assert.match(app, /beforeinstallprompt/);
  assert.match(app, /appinstalled/);
  assert.match(app, /serviceWorker\.register\('\/service-worker\.js'\)/);
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.scope, '/');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some((icon) => icon.src === '/assets/brand/smart-lebanon-mark.svg'));
  assert.match(serviceWorker, /addAll\(APP_SHELL\)/);
  assert.match(serviceWorker, /request\.mode === 'navigate'/);
});

test('PWA installation guidance is translated in all launch languages', () => {
  const match = app.match(/const translations = (\{[\s\S]*?\n\});/);
  const dictionaries = vm.runInNewContext(`(${match[1]})`);
  for (const locale of ['ar', 'en', 'fr']) {
    assert.ok(dictionaries[locale].installApp, `${locale} install button label`);
    assert.ok(dictionaries[locale].installHelp, `${locale} install guidance`);
  }
});


test('discovery controls provide purposeful motion and respect reduced-motion preferences', async () => {
  const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /--motion-fast:/);
  assert.match(css, /\.category-card:hover::after/);
  assert.match(css, /\.mini-card:hover span/);
  assert.match(css, /\.button:hover::after/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /transition:\s*none!important/);
});


test('owner console is protected and content publication requires verification', async () => {
  const adminHtml = await readFile(new URL('../admin/index.html', import.meta.url), 'utf8');
  const adminJs = await readFile(new URL('../admin/admin.js', import.meta.url), 'utf8');
  const adminManifest = JSON.parse(await readFile(new URL('../admin/manifest.webmanifest', import.meta.url), 'utf8'));
  const adminServiceWorker = await readFile(new URL('../admin/service-worker.js', import.meta.url), 'utf8');
  const adminApi = await readFile(new URL('../functions/api/admin/[[path]].js', import.meta.url), 'utf8');
  const publicApi = await readFile(new URL('../functions/api/content.js', import.meta.url), 'utf8');
  assert.match(adminHtml, /issaapplication@gmail\.com/);
  assert.match(adminHtml, /admin-install-app/);
  assert.match(adminHtml, /admin\/manifest\.webmanifest/);
  assert.match(adminJs, /beforeinstallprompt/);
  assert.match(adminJs, /appinstalled/);
  assert.match(adminJs, /admin\/service-worker\.js/);
  assert.equal(adminManifest.start_url, '/admin/');
  assert.equal(adminManifest.scope, '/admin/');
  assert.equal(adminManifest.display, 'standalone');
  assert.match(adminServiceWorker, /event\.respondWith\(fetch\(request\)\)/);
  assert.doesNotMatch(adminServiceWorker, /caches\.(?:open|put|addAll)/);
  assert.match(adminHtml, /name="robots" content="noindex,nofollow"/);
  assert.match(adminJs, /\/api\/admin\/health/);
  assert.match(adminJs, /\/api\/admin\/items/);
  assert.match(adminApi, /Cf-Access-Jwt-Assertion/);
  assert.match(adminApi, /48a9ee21e9d229a3a500f82f54ba454a3e2bb8e2e8882d69d191f04d0957b6f0/);
  assert.ok(adminJs.includes("Promise.allSettled"));
  assert.ok(serviceWorker.includes("/api/admin/"));
  assert.ok(serviceWorker.includes("/admin/"));
  assert.match(adminApi, /crypto\.subtle\.verify/);
  assert.match(adminApi, /claims\.email !== OWNER_EMAIL/);
  assert.match(adminApi, /verification_required/);
  assert.match(adminApi, /verification_date_future/);
  assert.match(adminApi, /expiry_before_verification/);
  assert.match(adminApi, /listing_already_expired/);
  assert.ok(adminApi.includes("expires_at >= ?"));
  assert.match(adminApi, /source_https_required/);
  assert.match(publicApi, /status = 'published'/);
  assert.match(publicApi, /expires_at IS NULL OR expires_at >=/);
});
