#!/usr/bin/env node
/**
 * Syncs Google Business Profile rating, review count, and latest 5-star reviews
 * via SerpApi (google_maps_reviews) into index.html, app.js, and specialty builders,
 * then regenerates all i18n and specialty HTML pages.
 *
 * Usage: SERPAPI_KEY=... node scripts/update-reviews.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const apiKey = process.env.SERPAPI_KEY;
if (!apiKey) {
  console.error('Missing SERPAPI_KEY environment variable.');
  process.exit(1);
}

const DATA_ID = '0x12a4c7c5e4f51e6f:0xf97f1de6a7624439';
const apiUrl = `https://serpapi.com/search.json?engine=google_maps_reviews&data_id=${encodeURIComponent(DATA_ID)}&hl=es&sort_by=newestFirst&api_key=${encodeURIComponent(apiKey)}`;

const res = await fetch(apiUrl);
if (!res.ok) {
  throw new Error(`SerpApi HTTP ${res.status}: ${await res.text()}`);
}
const data = await res.json();
if (data.error) {
  throw new Error(`SerpApi error: ${data.error}`);
}

const ratingNum = Number(data.place_info?.rating);
const reviewCount = Number(data.place_info?.reviews);
if (!Number.isFinite(ratingNum) || !Number.isFinite(reviewCount) || reviewCount <= 0) {
  throw new Error(`Invalid place_info from SerpApi: ${JSON.stringify(data.place_info)}`);
}

const ratingDot = ratingNum.toFixed(1);
const ratingComma = ratingDot.replace('.', ',');

const selectedReviews = (data.reviews || [])
  .filter((r) => Number(r.rating) === 5 && typeof r.snippet === 'string' && r.snippet.trim().length >= 30)
  .slice(0, 4);

if (selectedReviews.length < 4) {
  throw new Error(`Expected at least 4 five-star reviews with text, got ${selectedReviews.length}`);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncateQuote(text, maxLen = 230) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen).replace(/\s+\S*$/, '');
  return `${cut}…`;
}

function localizeDate(esDate) {
  const raw = String(esDate || '').trim();
  const m = raw.match(/^Hace\s+(un|una|\d+)\s+(día|días|semana|semanas|mes|meses|año|años)$/i);
  if (!m) {
    return {
      ca: `${raw} · Google`,
      es: `${raw} · Google`,
      en: `${raw} · Google`,
    };
  }
  const n = m[1].toLowerCase() === 'un' || m[1].toLowerCase() === 'una' ? 1 : Number(m[1]);
  const unit = m[2].toLowerCase();
  const map = {
    día: { ca: 'dia', es: 'día', en: 'day' },
    días: { ca: 'dies', es: 'días', en: 'days' },
    semana: { ca: 'setmana', es: 'semana', en: 'week' },
    semanas: { ca: 'setmanes', es: 'semanas', en: 'weeks' },
    mes: { ca: 'mes', es: 'mes', en: 'month' },
    meses: { ca: 'mesos', es: 'meses', en: 'months' },
    año: { ca: 'any', es: 'año', en: 'year' },
    años: { ca: 'anys', es: 'años', en: 'years' },
  };
  const u = map[unit];
  return {
    ca: `Fa ${n} ${u.ca} · Google`,
    es: `Hace ${n === 1 && unit === 'año' ? '1 año' : `${n} ${u.es}`} · Google`,
    en: `${n} ${u.en} ago · Google`,
  };
}

const STAR_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const FIVE_STARS = Array(5).fill(STAR_SVG).join('\n              ');

const localizedDates = selectedReviews.map((r) => localizeDate(r.date));

const cardsHtml = selectedReviews
  .map((r, idx) => {
    const delayClass = idx === 0 ? '' : ` delay-${idx}`;
    const author = escapeHtml(r.user?.name || 'Client verificat');
    const quote = escapeHtml(truncateQuote(r.snippet));
    const dateCa = escapeHtml(localizedDates[idx].ca);
    return `        <article class="review-card reveal${delayClass}">
          <div class="review-card-header">
            <div>
              <h3 class="review-author">${author}</h3>
              <div class="review-meta" data-i18n="review_${idx + 1}_date">${dateCa}</div>
            </div>
            <div class="reviews-stars" aria-label="5 de 5 estrelles">
              ${FIVE_STARS}
            </div>
          </div>
          <blockquote class="review-quote">
            «${quote}»
          </blockquote>
        </article>`;
  })
  .join('\n\n');

// 1. Update index.html
const indexPath = path.join(rootDir, 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');

indexHtml = indexHtml
  .replace(/"ratingValue":\s*"[^"]+"/, `"ratingValue": "${ratingDot}"`)
  .replace(/"reviewCount":\s*"[^"]+"/, `"reviewCount": "${reviewCount}"`)
  .replace(/<span class="reviews-rating-score">[^<]+<\/span>/, `<span class="reviews-rating-score">${ratingComma}</span>`)
  .replace(
    /(<div class="reviews-count" data-i18n="reviews_count">)[^<]+(<\/div>)/,
    `$1Basat en ${reviewCount} ressenyes verificades a Google$2`
  )
  .replace(
    /<!-- REVIEWS_GRID_START -->[\s\S]*?<!-- REVIEWS_GRID_END -->/,
    `<!-- REVIEWS_GRID_START -->\n      <div class="reviews-grid">\n${cardsHtml}\n      </div>\n      <!-- REVIEWS_GRID_END -->`
  );

fs.writeFileSync(indexPath, indexHtml, 'utf8');

// 2. Update app.js translations (reviews_count & review_1_date..review_4_date)
const appJsPath = path.join(rootDir, 'app.js');
let appJs = fs.readFileSync(appJsPath, 'utf8');

appJs = appJs
  .replace(/reviews_count:\s*"Basat en \d+ ressenyes verificades a Google"/, `reviews_count: "Basat en ${reviewCount} ressenyes verificades a Google"`)
  .replace(/reviews_count:\s*"Basado en \d+ reseñas verificadas en Google"/, `reviews_count: "Basado en ${reviewCount} reseñas verificadas en Google"`)
  .replace(/reviews_count:\s*"Based on \d+ verified Google reviews"/, `reviews_count: "Based on ${reviewCount} verified Google reviews"`);

// Replace inside ca, es, en sections by splitting on reviews_cta markers
const langOrder = ['ca', 'es', 'en'];
let partIdx = 0;
appJs = appJs.replace(
  /(reviews_cta:\s*"[^"]+",\n)([\s\S]*?)(?=\n    values_kicker:)/g,
  (full, ctaLine) => {
    const lang = langOrder[partIdx++];
    const dateLines = localizedDates
      .map((d, i) => `    review_${i + 1}_date: "${d[lang]}",`)
      .join('\n');
    return `${ctaLine}${dateLines}`;
  }
);

fs.writeFileSync(appJsPath, appJs, 'utf8');

// 3. Update AggregateRating in build-laboral.mjs and build-specialties.mjs
for (const rel of ['scripts/build-laboral.mjs', 'scripts/build-specialties.mjs']) {
  const filePath = path.join(rootDir, rel);
  let src = fs.readFileSync(filePath, 'utf8');
  src = src
    .replace(/ratingValue:\s*'[^']+'/, `ratingValue: '${ratingDot}'`)
    .replace(/reviewCount:\s*'[^']+'/, `reviewCount: '${reviewCount}'`);
  fs.writeFileSync(filePath, src, 'utf8');
}

// 4. Rebuild all i18n and specialty HTML pages
execFileSync(process.execPath, [path.join(rootDir, 'scripts/build-i18n.mjs')], {
  cwd: rootDir,
  stdio: 'inherit',
});

console.log(`Synced Google Reviews: ${ratingDot}/5 (${reviewCount} reviews)`);
