// Views: hash-routed pages for NusaStats. Every link reaches a real section,
// every control does what it says: tabs switch the chart's metric, the
// provinces table sorts and filters, and the download button exports a CSV.

import { barChart, lineChart, hbarChart, donutChart } from './charts.js';
import {
  COUNTRY, HEADLINE, GDP_GROWTH, INFLATION, UNEMPLOYMENT, POPULATION_HISTORY,
  AGE_STRUCTURE, SECTOR_SHARES, EMPLOYMENT_SHARES, POVERTY, PROVINCES, TRADE,
  SOCIETY, SOURCES,
} from './data.js';

const PAGES = [
  { route: 'overview', label: 'Overview' },
  { route: 'economy', label: 'Economy' },
  { route: 'population', label: 'Population' },
  { route: 'regions', label: 'Regions' },
  { route: 'society', label: 'Society' },
  { route: 'sources', label: 'Sources' },
];

const fmtInt = (n) => n.toLocaleString('en-US');
const fmtPop = (n) => `${(n / 1000000).toFixed(1)}m`;

function nav(route) {
  return `<nav class="topnav" aria-label="Sections">${PAGES.map((p) => `<a href="#/${p.route}" class="${p.route === route ? 'active' : ''}">${p.label}</a>`).join('')}</nav>`;
}

function kpiCards(items) {
  return `<section class="kpis" aria-label="Key figures">${items.map((k) => `
    <article class="kpi"><div class="kpi-value">${k.value}</div>
    <div class="kpi-label">${k.label}</div>
    <div class="kpi-sub">${k.sub}</div>
    <p class="kpi-detail">${k.detail}</p></article>`).join('')}</section>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function pageHead(route, title, intro) {
  return `<header class="brand"><a class="logo" href="#/overview"><span class="logo-mark" aria-hidden="true">▮▮▮</span> NusaStats</a>${nav(route)}</header>
  <section class="pagehead"><h1>${title}</h1><p>${intro}</p></section>`;
}

// ---- Overview -------------------------------------------------------------
let overviewMetric = 'growth';
const METRICS = {
  growth: { title: 'Real GDP growth, % per year', data: GDP_GROWTH, unit: '%', source: 'BPS — Statistics Indonesia' },
  inflation: { title: 'Consumer price inflation, % per year', data: INFLATION, unit: '%', source: 'BPS — Statistics Indonesia' },
  unemployment: { title: 'Open unemployment rate, % of labour force', data: UNEMPLOYMENT, unit: '%', source: 'BPS Sakernas, August each year' },
};

function renderOverview() {
  const m = METRICS[overviewMetric];
  const tabs = Object.entries(METRICS).map(([key, def]) => `<button type="button" class="tab${key === overviewMetric ? ' active' : ''}" data-metric="${key}" aria-pressed="${key === overviewMetric}">${def.title.split(',')[0]}</button>`).join('');
  return `${pageHead('overview', 'Indonesia in numbers', `The population, economy and society of ${COUNTRY.name} — ${COUNTRY.provinces} provinces, ${fmtInt(COUNTRY.regenciesCities)} regencies and cities, one archipelago of more than 17,000 islands. Every figure on this site names its source and year.`)}
  ${kpiCards(HEADLINE)}
  <section class="card"><h2>How the economy has moved</h2>
    <div class="tabs" role="tablist" aria-label="Choose indicator">${tabs}</div>
    <div id="metric-chart">${barChart(m.data.map((d) => ({ label: String(d.year), value: d.value })), { unit: m.unit })}</div>
    ${sourceLine(`${m.source}. ${m.title}.`)}
    <p class="note">The 2020 bar is the COVID-19 contraction (−2.07%); growth has run above 5% in every year since 2022.</p>
  </section>
  <section class="grid2">
    <article class="card"><h2>Population, 1961–2024</h2>
      ${lineChart(POPULATION_HISTORY.map((d) => ({ label: String(d.year), value: d.value })), { unit: 'm', decimals: 1 })}
      ${sourceLine('BPS censuses 1961–2020; World Bank estimate for 2024.')}
      <p class="note">Indonesia is the world’s 4th most populous country. About 56% of Indonesians live on Java, an island smaller than the UK.</p>
    </article>
    <article class="card"><h2>Who lives here</h2>
      <div class="donut-wrap">${donutChart(AGE_STRUCTURE.map((a, i) => ({ label: a.group, value: a.value, color: ['#0f766e', '#e8a33d', '#94a3b8'][i] })), { centre: '68.1%' })}
      <ul class="legend">${AGE_STRUCTURE.map((a, i) => `<li><span class="swatch" style="background:${['#0f766e', '#e8a33d', '#94a3b8'][i]}"></span>${a.group}: <strong>${a.value}%</strong></li>`).join('')}</ul></div>
      ${sourceLine('World Bank WDI, 2024.')}
      <p class="note">A young country: nearly a quarter of Indonesians are under 15, and only 7.3% are 65 or older.</p>
    </article>
  </section>
  <section class="card"><h2>At a glance</h2>
    <dl class="facts">
      <div><dt>Capital</dt><dd>${COUNTRY.capital} <span class="muted">(${COUNTRY.capitalNote})</span></dd></div>
      <div><dt>Official language</dt><dd>${COUNTRY.language}</dd></div>
      <div><dt>Currency</dt><dd>${COUNTRY.currency}</dd></div>
      <div><dt>Land area</dt><dd>${fmtInt(COUNTRY.landAreaKm2)} km² <span class="muted">(${COUNTRY.landAreaSource})</span></dd></div>
      <div><dt>Provinces</dt><dd>${COUNTRY.provinces} <span class="muted">· ${fmtInt(COUNTRY.regenciesCities)} regencies and cities</span></dd></div>
      <div><dt>Time zones</dt><dd>${COUNTRY.timeZones}</dd></div>
      <div><dt>Independence</dt><dd>${COUNTRY.independence}</dd></div>
      <div><dt>GDP (PPP)</dt><dd>US$4.67 trillion <span class="muted">(IMF, 2024)</span></dd></div>
    </dl>
  </section>`;
}

// ---- Economy --------------------------------------------------------------
function renderEconomy() {
  return `${pageHead('economy', 'Economy', 'Southeast Asia’s largest economy: US$1.40 trillion of GDP in 2024, growing a little over 5% a year.')}
  ${kpiCards([
    { label: 'GDP', value: '$1.40tr', sub: '2024 · World Bank', detail: 'Rp22,139 trillion at current prices (BPS).' },
    { label: 'GDP per capita', value: '$4,925', sub: '2024 · World Bank', detail: 'Up from $4,784 in 2023.' },
    { label: 'GDP growth', value: '5.03%', sub: '2024 · BPS', detail: 'Real growth; 5.05% in 2023, 5.31% in 2022.' },
    { label: 'Inflation', value: '1.57%', sub: '2024 · BPS', detail: 'Inside Bank Indonesia’s 2.5% ± 1% target.' },
  ])}
  <section class="card"><h2>Real GDP growth, 2015–2024</h2>
    ${barChart(GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })), { unit: '%' })}
    ${sourceLine('BPS — Statistics Indonesia, % change on previous year.')}
  </section>
  <section class="grid2">
    <article class="card"><h2>What the economy is made of</h2>
      ${hbarChart(SECTOR_SHARES.map((s) => ({ label: s.sector, value: s.value })), { unit: '%' })}
      ${sourceLine('CIA World Factbook / Destatis, 2024 estimates, % of GDP.')}
      <ul class="bullets">${SECTOR_SHARES.map((s) => `<li><strong>${s.sector} (${s.value}%)</strong> — ${s.note}</li>`).join('')}</ul>
    </article>
    <article class="card"><h2>Who works where</h2>
      ${hbarChart(EMPLOYMENT_SHARES.map((s) => ({ label: s.sector, value: s.value })), { unit: '%', color: '#b45309' })}
      ${sourceLine('World Bank WDI, 2024, % of total employment.')}
      <p class="note">Agriculture still employs more than a quarter of workers while producing about an eighth of GDP — the productivity gap that drives urban migration.</p>
    </article>
  </section>
  <section class="card"><h2>Trade and money</h2>
    <div class="trade-grid">${TRADE.map((t) => `<div class="trade"><div class="trade-value">${t.value}</div><div class="trade-label">${t.label}</div><div class="trade-sub">${t.sub}</div></div>`).join('')}</div>
    ${sourceLine('BPS and World Bank, 2024. Top exports: coal, palm oil, nickel products, natural gas and rubber; top buyers: China, the United States, Japan and India.')}
  </section>
  <section class="card"><h2>Inflation and jobs, 2020–2024</h2>
    <div class="grid2">
      <div>${barChart(INFLATION.map((d) => ({ label: String(d.year), value: d.value })), { unit: '%', color: '#b45309' })}${sourceLine('BPS, annual average CPI inflation.')}</div>
      <div>${barChart(UNEMPLOYMENT.map((d) => ({ label: String(d.year), value: d.value })), { unit: '%' })}${sourceLine('BPS Sakernas, August each year.')}</div>
    </div>
    <p class="note">Inflation spiked to 5.51% in 2022 as fuel subsidies were cut, then fell back to 1.57% in 2024. Unemployment has fallen every year since its 2020 pandemic peak of 7.07%.</p>
  </section>`;
}

// ---- Population -----------------------------------------------------------
function renderPopulation() {
  return `${pageHead('population', 'Population', '283.5 million people in 2024 — the world’s 4th largest population — spread across an archipelago, and still growing about 0.8% a year.')}
  ${kpiCards([
    { label: 'Population', value: '283.5m', sub: '2024 · World Bank', detail: '283,487,931 people.' },
    { label: 'Growth', value: '0.8%', sub: '2024 · World Bank', detail: 'About 2.2 million more people each year.' },
    { label: 'Density', value: '149 /km²', sub: '2024 · World Bank', detail: 'On Java it is over 1,100 people per km².' },
    { label: 'Urban share', value: '58.8%', sub: '2024 · World Bank', detail: 'Up from 57.9% in 2020.' },
  ])}
  <section class="card"><h2>Population growth, 1961–2024</h2>
    ${lineChart(POPULATION_HISTORY.map((d) => ({ label: String(d.year), value: d.value })), { unit: 'm', decimals: 1 })}
    ${sourceLine('BPS censuses 1961–2020; World Bank estimate for 2024.')}
    <p class="note">The population has nearly tripled since 1961. Growth has slowed from over 2% a year in the 1970s to 0.8% today; the UN expects Indonesia to pass 300 million people in the early 2030s.</p>
  </section>
  <section class="grid2">
    <article class="card"><h2>Age structure, 2024</h2>
      <div class="donut-wrap">${donutChart(AGE_STRUCTURE.map((a, i) => ({ label: a.group, value: a.value, color: ['#0f766e', '#e8a33d', '#94a3b8'][i] })), { centre: '68.1%' })}
      <ul class="legend">${AGE_STRUCTURE.map((a, i) => `<li><span class="swatch" style="background:${['#0f766e', '#e8a33d', '#94a3b8'][i]}"></span>${a.group}: <strong>${a.value}%</strong></li>`).join('')}</ul></div>
      ${sourceLine('World Bank WDI, 2024.')}
      <p class="note">The working-age share (15–64) is at its peak — a demographic dividend that lasts roughly until the 2030s.</p>
    </article>
    <article class="card"><h2>How long people live</h2>
      <div class="bigstat"><span class="bigstat-value">71.3</span><span class="bigstat-unit">years</span></div>
      <p class="note">Life expectancy at birth, 2023 (World Bank). Women live longer: 73.4 years against 69.2 for men (2024).</p>
      <dl class="facts">
        <div><dt>Fertility rate</dt><dd>2.1 births per woman <span class="muted">(World Bank, 2023)</span></dd></div>
        <div><dt>Median age</dt><dd>About 30 years <span class="muted">(UN World Population Prospects, 2024)</span></dd></div>
        <div><dt>Human Development Index</dt><dd>75.02 <span class="muted">(BPS, 2024)</span></dd></div>
      </dl>
    </article>
  </section>
  <section class="card"><h2>Where people live</h2>
    <p>Java holds about 56% of all Indonesians on less than 7% of the land. The three most populous provinces — West Java, East Java and Central Java — together hold more people than most countries. <a href="#/regions">See all provinces →</a></p>
    ${hbarChart(PROVINCES.slice(0, 6).map((p) => ({ label: p.name, value: p.pop / 1000000 })), { unit: 'm', decimals: 1, color: '#0f766e' })}
    ${sourceLine('BPS, 2020 Census, millions of people.')}
  </section>`;
}

// ---- Regions --------------------------------------------------------------
let regionSort = { key: 'pop', dir: -1 };
let regionQuery = '';

function sortedProvinces() {
  const q = regionQuery.trim().toLowerCase();
  const rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const { key, dir } = regionSort;
  const val = (p) => (key === 'density' ? p.pop / p.area : p[key]);
  return [...rows].sort((a, b) => {
    const va = val(a); const vb = val(b);
    if (typeof va === 'string') return dir * va.localeCompare(vb);
    return dir * (va - vb);
  });
}

function renderRegions() {
  const rows = sortedProvinces();
  const arrow = (key) => (regionSort.key === key ? (regionSort.dir === 1 ? ' ▲' : ' ▼') : '');
  const body = rows.length ? rows.map((p) => {
    const density = Math.round(p.pop / p.area);
    const share = ((p.pop / 283487931) * 100).toFixed(1);
    return `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${fmtPop(p.pop)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density)}</td><td class="num">${share}%</td></tr>`;
  }).join('') : `<tr><td colspan="6" class="empty">No province matches “${regionQuery}”. Try another name.</td></tr>`;
  return `${pageHead('regions', 'Regions', 'Indonesia’s 38 provinces, from West Java’s 48 million people in the 2020 Census to South Papua’s half a million today. The table below shows the 12 largest by the 2020 Census — sort it, or search it.')}
  <section class="card">
    <div class="toolbar">
      <label class="search">Search provinces <input id="region-search" type="search" placeholder="Type a province or capital…" value="${regionQuery.replace(/"/g, '&quot;')}" autocomplete="off"></label>
      <button type="button" id="region-csv" class="btn">Download table as CSV</button>
    </div>
    <div class="table-wrap"><table class="data-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Province${arrow('name')}</button></th>
        <th><button type="button" data-sort="capital">Capital${arrow('capital')}</button></th>
        <th class="num"><button type="button" data-sort="pop">Population (2020)${arrow('pop')}</button></th>
        <th class="num"><button type="button" data-sort="area">Area (km²)${arrow('area')}</button></th>
        <th class="num"><button type="button" data-sort="density">Density (/km²)${arrow('density')}</button></th>
        <th class="num"><button type="button" data-sort="pop">Share of Indonesia${arrow('pop')}</button></th>
      </tr></thead>
      <tbody>${body}</tbody>
    </table></div>
    ${sourceLine('BPS, 2020 Census. Density is computed from the census population and the province’s land area. Shares use the World Bank 2024 population of 283,487,931.')}
    <p class="note">Jakarta is the densest province by far — about 15,900 people per km² — while East Kalimantan, the future capital’s province, has fewer than 30 per km². The newest provinces (South Papua, Central Papua, Highland Papua and Southwest Papua, created in 2022) are not in the 2020 Census table.</p>
  </section>
  <section class="card"><h2>Island groups</h2>
    <p>Java is the demographic heart: roughly 56% of Indonesians live there. Sumatra holds about a fifth, Sulawesi about 7%, Kalimantan about 6%, and Bali, Nusa Tenggara, Maluku and Papua share the rest. <span class="muted">(BPS, 2020 Census.)</span></p>
  </section>`;
}

// ---- Society --------------------------------------------------------------
function renderSociety() {
  return `${pageHead('society', 'Society', 'Health, education and living standards: a country getting healthier and more connected, with poverty at its lowest ever recorded.')}
  ${kpiCards(SOCIETY)}
  <section class="card"><h2>Poverty is falling</h2>
    ${barChart(POVERTY.map((d) => ({ label: String(d.year), value: d.value })), { unit: '%' })}
    ${sourceLine('BPS, September each year, % of population below the poverty line.')}
    <p class="note">The poverty rate fell from 10.19% in September 2020 to 8.57% in September 2024 — 24.06 million people, the lowest level since BPS began publishing the series in 1960. The poverty line in September 2024 was Rp595,242 per person per month.</p>
  </section>
  <section class="grid2">
    <article class="card"><h2>Connected and learning</h2>
      <dl class="facts">
        <div><dt>Internet users</dt><dd>72.8% of the population <span class="muted">(World Bank, 2024)</span></dd></div>
        <div><dt>Adult literacy</dt><dd>About 96% <span class="muted">(UNESCO)</span></dd></div>
        <div><dt>Primary enrolment</dt><dd>100.4% gross <span class="muted">(World Bank, 2025)</span></dd></div>
        <div><dt>Access to electricity</dt><dd>99.4% <span class="muted">(World Bank, 2023)</span></dd></div>
        <div><dt>Foreign visitors</dt><dd>13.9 million <span class="muted">(BPS, 2024)</span></dd></div>
      </dl>
    </article>
    <article class="card"><h2>Work</h2>
      <dl class="facts">
        <div><dt>Unemployment</dt><dd>4.91% <span class="muted">(BPS, August 2024)</span></dd></div>
        <div><dt>Informal workers</dt><dd>58% of all workers <span class="muted">(BPS, 2024)</span></dd></div>
        <div><dt>Labour force participation</dt><dd>68% <span class="muted">(World Bank, 2025)</span></dd></div>
        <div><dt>Female participation</dt><dd>56.4% <span class="muted">(2024)</span></dd></div>
        <div><dt>Median monthly income</dt><dd>A little over Rp2 million <span class="muted">(2024)</span></dd></div>
      </dl>
    </article>
  </section>`;
}

// ---- Sources --------------------------------------------------------------
function renderSources() {
  return `${pageHead('sources', 'Sources & method', 'Every number on this site comes from a named official source. Nothing is estimated by us, and nothing is fetched from the internet at run time — this page works fully offline.')}
  <section class="card"><h2>Where the numbers come from</h2>
    <dl class="facts">${SOURCES.map((s) => `<div><dt>${s.name}</dt><dd>${s.what}<br><span class="muted">${s.url}</span></dd></div>`).join('')}</dl>
  </section>
  <section class="card"><h2>Method notes</h2>
    <ul class="bullets">
      <li>Population figures mix two series that measure different things: BPS censuses count people on census day; the World Bank’s 2024 estimate (283,487,931) is its modelled mid-year population. The civil registry (Dukcapil) counts registered residents and is higher still — about 290 million in mid-2026 — because it counts registrations, not residents.</li>
      <li>GDP growth, inflation, unemployment and poverty are BPS headline figures, quoted exactly as BPS publishes them.</li>
      <li>Province densities are computed in the browser from the census population and land area shown in the table — the arithmetic is visible, not hidden.</li>
      <li>Figures are rounded for display; the underlying values are the published ones. Where a source revises a figure, the newer release wins.</li>
    </ul>
  </section>
  <section class="card"><h2>About this site</h2>
    <p>NusaStats is an original, independent statistics site built for make.fun’s “Make the best national statistics site” bounty. It is not affiliated with BPS, the World Bank, or the Government of Indonesia. It runs entirely from its own files: no trackers, no cookies, no network requests.</p>
  </section>`;
}

// ---- Router ----------------------------------------------------------------
const RENDERERS = {
  overview: renderOverview,
  economy: renderEconomy,
  population: renderPopulation,
  regions: renderRegions,
  society: renderSociety,
  sources: renderSources,
};

export function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return RENDERERS[hash] ? hash : 'overview';
}

export function render(route) {
  const main = document.getElementById('app');
  main.innerHTML = RENDERERS[route]();
  document.title = `NusaStats — Indonesia in numbers · ${PAGES.find((p) => p.route === route).label}`;
  window.scrollTo(0, 0);
  wireControls(route);
}

function wireControls(route) {
  document.querySelectorAll('[data-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      overviewMetric = btn.dataset.metric;
      render('overview');
    });
  });
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (regionSort.key === key) regionSort.dir *= -1;
      else regionSort = { key, dir: key === 'name' || key === 'capital' ? 1 : -1 };
      render('regions');
      const input = document.getElementById('region-search');
      if (input) input.focus();
    });
  });
  const search = document.getElementById('region-search');
  if (search) {
    search.addEventListener('input', () => {
      regionQuery = search.value;
      render('regions');
      const next = document.getElementById('region-search');
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    });
  }
  const csv = document.getElementById('region-csv');
  if (csv) {
    csv.addEventListener('click', () => {
      const header = 'Province,Capital,Population 2020,Area km2,Density per km2\n';
      const lines = sortedProvinces().map((p) => `${p.name},${p.capital},${p.pop},${p.area},${Math.round(p.pop / p.area)}`).join('\n');
      const blob = new Blob([header + lines], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'indonesia-provinces-2020.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
}

export function footer() {
  return `<footer class="site-footer"><p>NusaStats — Indonesia in numbers. Figures: BPS Statistics Indonesia, World Bank, CIA World Factbook, IMF. Built as a static site; no cookies, no tracking, no network requests.</p><p><a href="#/sources">Sources &amp; method</a> · <a href="#/overview">Back to overview</a></p></footer>`;
}
