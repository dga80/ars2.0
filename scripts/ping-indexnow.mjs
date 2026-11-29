#!/usr/bin/env node
/**
 * Notifies Bing / IndexNow immediately of all canonical URLs on www.arsadvocats.com.
 * Usage: node scripts/ping-indexnow.mjs
 */

const HOST = 'www.arsadvocats.com';
const KEY = 'a7d49e2c8b1640f59c3e71d82a4b60e9';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/es/`,
  `https://${HOST}/en/`,
  `https://${HOST}/advocat-laboralista-granollers/`,
  `https://${HOST}/es/abogado-laboralista-granollers/`,
  `https://${HOST}/en/employment-lawyer-granollers/`,
  `https://${HOST}/llms.txt`,
  `https://${HOST}/sitemap.xml`,
];

const ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
];

for (const endpoint of ENDPOINTS) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: URL_LIST,
    }),
  });
  const body = await res.text();
  console.log(`${endpoint} -> HTTP ${res.status}`, body ? `(${body.slice(0, 120)})` : '');
}
