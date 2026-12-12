#!/usr/bin/env node
/**
 * Notifies Bing / IndexNow immediately of all 33 canonical URLs + llms.txt + sitemap.xml on www.arsadvocats.com.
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
  `https://${HOST}/advocat-familia-divorcis-granollers/`,
  `https://${HOST}/es/abogado-familia-divorcios-granollers/`,
  `https://${HOST}/en/family-divorce-lawyer-granollers/`,
  `https://${HOST}/advocat-herencies-successions-granollers/`,
  `https://${HOST}/es/abogado-herencias-sucesiones-granollers/`,
  `https://${HOST}/en/inheritance-wills-lawyer-granollers/`,
  `https://${HOST}/advocat-penalista-granollers/`,
  `https://${HOST}/es/abogado-penalista-granollers/`,
  `https://${HOST}/en/criminal-defense-lawyer-granollers/`,
  `https://${HOST}/advocat-immobiliari-desnonaments-granollers/`,
  `https://${HOST}/es/abogado-inmobiliario-desahucios-granollers/`,
  `https://${HOST}/en/real-estate-evictions-lawyer-granollers/`,
  `https://${HOST}/advocat-mercantil-segona-oportunitat-granollers/`,
  `https://${HOST}/es/abogado-mercantil-segunda-oportunidad-granollers/`,
  `https://${HOST}/en/corporate-second-chance-lawyer-granollers/`,
  `https://${HOST}/advocat-civil-reclamacions-granollers/`,
  `https://${HOST}/es/abogado-civil-reclamaciones-granollers/`,
  `https://${HOST}/en/civil-litigation-claims-lawyer-granollers/`,
  `https://${HOST}/advocat-llei-segona-oportunitat-granollers/`,
  `https://${HOST}/es/abogado-ley-segunda-oportunidad-granollers/`,
  `https://${HOST}/en/second-chance-law-debt-relief-lawyer-granollers/`,
  `https://${HOST}/advocat-accidents-transit-granollers/`,
  `https://${HOST}/es/abogado-accidentes-trafico-granollers/`,
  `https://${HOST}/en/traffic-accident-injury-lawyer-granollers/`,
  `https://${HOST}/advocat-dret-bancari-hipoteques-granollers/`,
  `https://${HOST}/es/abogado-derecho-bancario-hipotecas-granollers/`,
  `https://${HOST}/en/banking-mortgage-claims-lawyer-granollers/`,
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
  console.log(`${endpoint} (${URL_LIST.length} URLs) -> HTTP ${res.status}`, body ? `(${body.slice(0, 120)})` : '');
}
