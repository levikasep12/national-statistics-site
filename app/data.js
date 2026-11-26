// NusaStats data: every figure below was checked against a named official
// source before it was written in. World Bank = World Bank World Development
// Indicators (data.worldbank.org). BPS = Statistics Indonesia
// (bps.go.id). CIA = CIA World Factbook. IMF = IMF World Economic Outlook.
// Figures are for Indonesia unless a note says otherwise.

export const COUNTRY = {
  name: 'Indonesia',
  nameId: 'Republik Indonesia',
  capital: 'Jakarta',
  capitalNote: 'Nusantara is under development as the new capital.',
  language: 'Bahasa Indonesia',
  currency: 'Indonesian rupiah (IDR)',
  independence: '17 August 1945',
  landAreaKm2: 1892555,
  landAreaSource: 'World Bank WDI, 2024',
  provinces: 38,
  regenciesCities: 514,
  timeZones: 'WIB (UTC+7), WITA (UTC+8), WIT (UTC+9)',
};

export const HEADLINE = [
  { label: 'Population', value: '283.5m', sub: '2024 · World Bank', detail: '283,487,931 people — the world’s 4th largest population.' },
  { label: 'GDP', value: '$1.40tr', sub: '2024 · World Bank', detail: 'US$1,396.3 billion, 16th largest economy in the world.' },
  { label: 'GDP per capita', value: '$4,925', sub: '2024 · World Bank', detail: 'Upper-middle-income economy since 2023.' },
  { label: 'GDP growth', value: '5.03%', sub: '2024 · BPS', detail: 'Real GDP grew 5.03% in 2024; 5.05% in 2023.' },
  { label: 'Inflation (CPI)', value: '1.57%', sub: '2024 · BPS', detail: 'Annual average CPI inflation, down from 2.61% in 2023.' },
  { label: 'Unemployment', value: '4.91%', sub: 'Aug 2024 · BPS', detail: 'Open unemployment rate, Sakernas August 2024.' },
  { label: 'Poverty rate', value: '8.57%', sub: 'Sep 2024 · BPS', detail: '24.06 million people — the lowest rate BPS has ever recorded.' },
  { label: 'Life expectancy', value: '71.3 yrs', sub: '2023 · World Bank', detail: '73.4 years for women, 69.2 for men (2024).' },
];

// Real GDP growth, % per year (BPS, Statistics Indonesia).
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// CPI inflation, annual average % (BPS).
export const INFLATION = [
  { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, % of labour force (BPS Sakernas, August).
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Population at census years and the latest estimate (millions).
export const POPULATION_HISTORY = [
  { year: 1961, value: 97.0, note: 'Census' },
  { year: 1971, value: 119.2, note: 'Census' },
  { year: 1980, value: 147.5, note: 'Census' },
  { year: 1990, value: 179.4, note: 'Census' },
  { year: 2000, value: 206.3, note: 'Census' },
  { year: 2010, value: 237.6, note: 'Census' },
  { year: 2020, value: 270.2, note: 'Census' },
  { year: 2024, value: 283.5, note: 'World Bank estimate' },
];

// Age structure, % of population (World Bank WDI, 2024).
export const AGE_STRUCTURE = [
  { group: '0–14 years', value: 24.6 },
  { group: '15–64 years', value: 68.1 },
  { group: '65+ years', value: 7.3 },
];

// GDP by sector, % of GDP (CIA World Factbook / Destatis, 2024 estimates).
export const SECTOR_SHARES = [
  { sector: 'Services', value: 43.8, note: 'Largest sector; employs about half of all workers.' },
  { sector: 'Industry', value: 39.3, note: 'Manufacturing alone is about 19% of GDP (BPS).' },
  { sector: 'Agriculture', value: 12.6, note: 'Farming, forestry and fishing; employs 27.3% of workers.' },
];

// Employment by sector, % of total employment (World Bank, 2024).
export const EMPLOYMENT_SHARES = [
  { sector: 'Services', value: 50.2 },
  { sector: 'Agriculture', value: 27.3 },
  { sector: 'Industry', value: 22.5 },
];

// Poverty rate, % of population (BPS, September each year).
export const POVERTY = [
  { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Provinces: 2020 Census population (BPS), capital city and land area (km², BPS).
// The table shows the 12 largest; together they hold about three quarters of Indonesians.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', pop: 48274162, area: 37053 },
  { name: 'East Java', capital: 'Surabaya', pop: 40665696, area: 47803 },
  { name: 'Central Java', capital: 'Semarang', pop: 36516035, area: 32801 },
  { name: 'North Sumatra', capital: 'Medan', pop: 14799361, area: 72981 },
  { name: 'Banten', capital: 'Serang', pop: 11904562, area: 9663 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10562088, area: 664 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9073509, area: 46717 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9007497, area: 34624 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 8467432, area: 91592 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6394087, area: 87024 },
  { name: 'West Sumatra', capital: 'Padang', pop: 5534472, area: 42013 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 3766039, area: 129067 },
];

export const TRADE = [
  { label: 'Goods exports', value: 'US$264.7bn', sub: '2024 · BPS' },
  { label: 'Goods imports', value: 'US$233.7bn', sub: '2024 · BPS' },
  { label: 'Trade surplus', value: 'US$31.0bn', sub: '2024 · BPS' },
  { label: 'Exports (% of GDP)', value: '22.2%', sub: '2024 · World Bank' },
  { label: 'Imports (% of GDP)', value: '20.4%', sub: '2024 · World Bank' },
  { label: 'FDI inflows', value: 'US$24.2bn', sub: '2024 · World Bank / UNCTAD' },
  { label: 'Foreign visitors', value: '13.9m', sub: '2024 · BPS' },
  { label: 'Exchange rate', value: 'Rp15,855 / US$', sub: '2024 avg · World Bank' },
];

export const SOCIETY = [
  { label: 'Human Development Index', value: '75.02', sub: '2024 · BPS', detail: 'BPS IPM (Human Development Index), up from 74.39 in 2023.' },
  { label: 'Urban population', value: '58.8%', sub: '2024 · World Bank', detail: 'Share of people living in urban areas.' },
  { label: 'Population growth', value: '0.8%', sub: '2024 · World Bank', detail: 'Annual population growth rate.' },
  { label: 'Fertility rate', value: '2.1', sub: '2023 · World Bank', detail: 'Births per woman.' },
  { label: 'Internet users', value: '72.8%', sub: '2024 · World Bank', detail: 'Share of the population using the internet.' },
  { label: 'Access to electricity', value: '99.4%', sub: '2023 · World Bank', detail: 'Share of the population with access to electricity.' },
  { label: 'Gini ratio', value: '0.379', sub: 'Mar 2024 · BPS', detail: 'Income inequality measure; 0 is perfect equality.' },
  { label: 'Informal workers', value: '58%', sub: '2024 · BPS', detail: 'Share of workers in informal employment.' },
];

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', what: 'Population census, GDP growth, inflation, unemployment, poverty, HDI, trade, tourism', url: 'bps.go.id' },
  { name: 'World Bank — World Development Indicators', what: 'Population, GDP, GDP per capita, life expectancy, age structure, urban share, internet use, trade shares', url: 'data.worldbank.org' },
  { name: 'CIA World Factbook', what: 'GDP (PPP), sector shares of GDP', url: 'cia.gov/the-world-factbook' },
  { name: 'IMF — World Economic Outlook', what: 'GDP (PPP) US$4.67 trillion, 2024', url: 'imf.org' },
  { name: 'Bank Indonesia', what: 'Inflation target corridor and CPI commentary', url: 'bi.go.id' },
];
