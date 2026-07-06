// ---- Generic helpers ----
function num(v){
  if(v === undefined || v === null) return null;
  if(typeof v === 'string'){
    const t = v.trim();
    if(t === '' || t === 'None' || t === '-' || t === 'n/a') return null;
    v = t.replace(/%/g,'');
  }
  const n = parseFloat(v);
  return isNaN(n) ? null : n;
}

function fmtMoney(n){
  if(n === null || n === undefined || isNaN(n)) return 'n/a';
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  if(abs >= 1e12) return sign + '$' + (abs/1e12).toFixed(2) + 'T';
  if(abs >= 1e9)  return sign + '$' + (abs/1e9).toFixed(2)  + 'B';
  if(abs >= 1e6)  return sign + '$' + (abs/1e6).toFixed(2)  + 'M';
  return sign + '$' + abs.toFixed(2);
}
function fmtPrice(n){ return (n === null || n === undefined || isNaN(n)) ? 'n/a' : '$' + n.toFixed(2); }
function fmtRatio(n, suffix){ return (n === null || n === undefined || isNaN(n)) ? 'N/A' : n.toFixed(2) + (suffix||''); }
function fmtPct(n){ return (n === null || n === undefined || isNaN(n)) ? 'N/A' : n.toFixed(1) + '%'; }

// ---- Classification against IDEAL_RANGES ----
function classify(value, rule){
  if(value === null || value === undefined || isNaN(value)) return 'na';
  if(rule.type === 'range'){
    const { min, max } = rule;
    if(value >= min && value <= max) return 'green';
    const tol = (max - min) * 0.25 || max * 0.25;
    if(value >= min - tol && value <= max + tol) return 'amber';
    return 'red';
  }
  if(rule.type === 'floor'){
    if(value >= rule.min) return 'green';
    if(value >= rule.min * 0.7) return 'amber';
    return 'red';
  }
  if(rule.type === 'ceiling'){
    if(value <= rule.max) return 'green';
    if(value <= rule.max * 1.5) return 'amber';
    return 'red';
  }
  return 'na';
}

function noteFor(rule, status){
  if(status === 'na') return 'No data available from the API for this metric.';
  if(rule.type === 'range'){
    if(status === 'green') return `Inside the ideal range (${rule.min}–${rule.max}${rule.unit||''}).`;
    if(status === 'amber') return `Just outside the ideal range (${rule.min}–${rule.max}${rule.unit||''}) — borderline.`;
    return `Well outside the ideal range (${rule.min}–${rule.max}${rule.unit||''}).`;
  }
  if(rule.type === 'floor'){
    if(status === 'green') return `Meets the minimum target of ${rule.min}${rule.unit||''}.`;
    if(status === 'amber') return `Just under the minimum target of ${rule.min}${rule.unit||''}.`;
    return `Well under the minimum target of ${rule.min}${rule.unit||''}.`;
  }
  if(rule.type === 'ceiling'){
    if(status === 'green') return `Under the ideal ceiling of ${rule.max}${rule.unit||''}.`;
    if(status === 'amber') return `Somewhat above the ideal ceiling of ${rule.max}${rule.unit||''}.`;
    return `Well above the ideal ceiling of ${rule.max}${rule.unit||''}.`;
  }
  return '';
}

function tagFor(status){
  return { green:'Beat', amber:'Caution', red:'Miss', na:'N/A' }[status] || 'N/A';
}

function buildCard(label, key, rawValue, displayValue){
  const rule = IDEAL_RANGES[key];
  const status = classify(rawValue, rule);
  return { label, status, value: displayValue, ideal: rule.label, note: noteFor(rule, status) };
}

function scoreGroup(cards){
  const counted = cards.filter(c => c.status !== 'na');
  if(counted.length === 0) return null;
  const pts = counted.reduce((sum,c) => sum + ({green:100, amber:50, red:0}[c.status] || 0), 0);
  return Math.round(pts / counted.length);
}

// ---- Financial Modeling Prep API key storage ----
const FMP_KEY_STORAGE = 'fmp_api_key';
const DEFAULT_FMP_KEY = '';
function getApiKey(){ return localStorage.getItem(FMP_KEY_STORAGE) || DEFAULT_FMP_KEY; }
function setApiKey(key){ localStorage.setItem(FMP_KEY_STORAGE, key); }

async function fmpFetch(path, params){
  const key = getApiKey();
  const qs = new URLSearchParams(Object.assign({}, params, { apikey: key })).toString();
  const url = `https://financialmodelingprep.com/stable/${path}?${qs}`;
  const res = await fetch(url);
  let json = null;
  try{ json = await res.json(); } catch(e){ /* non-JSON (plain-text plan/limit error) */ }

  if(!res.ok){
    const msg = (json && json['Error Message']) || '';
    if(res.status === 401 || /invalid api key/i.test(msg)) throw new Error('BAD_KEY');
    if(res.status === 429) throw new Error('RATE_LIMIT');
    if(res.status === 402) throw new Error('PLAN_RESTRICTED');
    throw new Error('API_ERROR');
  }
  if(json && json['Error Message']) throw new Error('API_ERROR');
  return json;
}

// ---- Build a live report for any ticker via Financial Modeling Prep ----
async function buildLiveReport(ticker){
  const [quoteArr, profileArr, ratiosArr, keyMetricsArr, incomeArr, cashflowArr] = await Promise.all([
    fmpFetch('quote', { symbol: ticker }),
    fmpFetch('profile', { symbol: ticker }),
    fmpFetch('ratios-ttm', { symbol: ticker }),
    fmpFetch('key-metrics-ttm', { symbol: ticker }),
    fmpFetch('income-statement', { symbol: ticker, limit: 5 }),
    fmpFetch('cash-flow-statement', { symbol: ticker, limit: 5 })
  ]);

  const quote = (quoteArr && quoteArr[0]) || null;
  const profile = (profileArr && profileArr[0]) || null;
  const ratios = (ratiosArr && ratiosArr[0]) || null;
  const keyMetrics = (keyMetricsArr && keyMetricsArr[0]) || null;
  const reports = Array.isArray(incomeArr) ? incomeArr : [];
  const cfReports = Array.isArray(cashflowArr) ? cashflowArr : [];

  if(!quote && !profile){
    throw new Error('NOT_FOUND');
  }

  const price = num(quote && quote.price);
  const changePct = num(quote && quote.changePercentage);

  const marketCap = num((quote && quote.marketCap) || (profile && profile.marketCap));
  const beta = num(profile && profile.beta);
  const eps = reports[0] ? num(reports[0].epsDiluted ?? reports[0].eps) : null;

  const pe = num(ratios && ratios.priceToEarningsRatioTTM);
  const fwdPe = null; // not available on the free plan
  const peg = num(ratios && ratios.priceToEarningsGrowthRatioTTM);
  const pb = num(ratios && ratios.priceToBookRatioTTM);
  const ps = num(ratios && ratios.priceToSalesRatioTTM);
  const evEbitda = num((ratios && ratios.enterpriseValueMultipleTTM) ?? (keyMetrics && keyMetrics.evToEBITDATTM));

  const grossMarginRaw = num(ratios && ratios.grossProfitMarginTTM);
  const grossMargin = grossMarginRaw != null ? grossMarginRaw * 100 : null;
  const operatingMarginRaw = num(ratios && ratios.operatingProfitMarginTTM);
  const operatingMargin = operatingMarginRaw != null ? operatingMarginRaw * 100 : null;
  const netMarginRaw = num(ratios && ratios.netProfitMarginTTM);
  const netMargin = netMarginRaw != null ? netMarginRaw * 100 : null;
  const ebitdaMarginRaw = num(ratios && ratios.ebitdaMarginTTM);
  const ebitdaMargin = ebitdaMarginRaw != null ? ebitdaMarginRaw * 100 : null;

  const roeRaw = num(keyMetrics && keyMetrics.returnOnEquityTTM);
  const roe = roeRaw != null ? roeRaw * 100 : null;
  const roaRaw = num(keyMetrics && keyMetrics.returnOnAssetsTTM);
  const roa = roaRaw != null ? roaRaw * 100 : null;

  // Revenue / EPS growth from annual income statements (most-recent-first, free plan caps at 5 years)
  const rev = reports.map(r => num(r.revenue));
  const epsHist = reports.map(r => num(r.epsDiluted ?? r.eps));
  const rev1yr = (rev[0] != null && rev[1] != null) ? (rev[0] / rev[1] - 1) * 100 : null;
  const epsGrowth = (epsHist[0] != null && epsHist[1] != null && epsHist[1] > 0) ? (epsHist[0] / epsHist[1] - 1) * 100 : null;
  let revCagr3 = null;
  if(rev[0] != null && rev[3] != null && rev[3] > 0){
    revCagr3 = (Math.pow(rev[0] / rev[3], 1/3) - 1) * 100;
  }
  let revCagr5 = null, cagr5Years = 0;
  const maxYears = Math.min(5, rev.length - 1);
  if(maxYears >= 2 && rev[maxYears] != null && rev[maxYears] > 0){
    revCagr5 = (Math.pow(rev[0] / rev[maxYears], 1/maxYears) - 1) * 100;
    cagr5Years = maxYears;
  }

  // Free cash flow from the cash flow statement
  const fcf0 = cfReports[0] ? num(cfReports[0].freeCashFlow) : null;
  const revenueTTM = rev[0];
  const fcfMargin = (revenueTTM && fcf0 != null) ? (fcf0 / revenueTTM * 100) : null;
  const pfcf = num(ratios && ratios.priceToFreeCashFlowRatioTTM);

  // ---- Build checklist cards ----
  const valuationCards = [
    buildCard('P/E Ratio (TTM)', 'pe', pe, fmtRatio(pe, 'x')),
    buildCard('Forward P/E', 'fwdPe', fwdPe, fmtRatio(fwdPe, 'x')),
    buildCard('PEG Ratio', 'peg', peg, fmtRatio(peg)),
    buildCard('P/B Ratio', 'pb', pb, fmtRatio(pb)),
    buildCard('P/S Ratio', 'ps', ps, fmtRatio(ps, 'x')),
    buildCard('EV/EBITDA', 'evEbitda', evEbitda, fmtRatio(evEbitda, 'x')),
    buildCard('P/FCF Ratio', 'pfcf', pfcf, fmtRatio(pfcf, 'x'))
  ];
  const marginCards = [
    buildCard('Gross Profit Margin', 'grossMargin', grossMargin, fmtPct(grossMargin)),
    buildCard('Operating Margin', 'operatingMargin', operatingMargin, fmtPct(operatingMargin)),
    buildCard('Net Profit Margin', 'netMargin', netMargin, fmtPct(netMargin)),
    buildCard('EBITDA Margin', 'ebitdaMargin', ebitdaMargin, fmtPct(ebitdaMargin)),
    buildCard('FCF Margin', 'fcfMargin', fcfMargin, fmtPct(fcfMargin))
  ];
  const growthCards = [
    buildCard('Revenue Growth (1-yr)', 'rev1yr', rev1yr, fmtPct(rev1yr)),
    buildCard('Revenue CAGR (3-yr)', 'revCagr3', revCagr3, fmtPct(revCagr3)),
    buildCard('Revenue CAGR (5-yr)' + (cagr5Years && cagr5Years < 5 ? ` (${cagr5Years}y data)` : ''), 'revCagr5', revCagr5, fmtPct(revCagr5)),
    buildCard('EPS Growth (YoY)', 'epsGrowth', epsGrowth, fmtPct(epsGrowth)),
    buildCard('Return on Equity', 'roe', roe, fmtPct(roe)),
    buildCard('Return on Assets', 'roa', roa, fmtPct(roa))
  ];

  const valuationScore = scoreGroup(valuationCards);
  const financialScore = scoreGroup(marginCards.concat(growthCards));

  const allCards = valuationCards.concat(marginCards, growthCards);
  const redCount = allCards.filter(c => c.status === 'red').length;
  const amberCount = allCards.filter(c => c.status === 'amber').length;
  const countedTotal = allCards.filter(c => c.status !== 'na').length;

  let riskScore = 50;
  if(countedTotal > 0){
    riskScore = Math.round((redCount / countedTotal) * 70 + (amberCount / countedTotal) * 30);
  }
  if(beta != null) riskScore = Math.round(riskScore * 0.85 + Math.min(Math.max((beta - 1) * 25, -15), 25));
  riskScore = Math.max(0, Math.min(100, riskScore));

  const growthInputs = [rev1yr, revCagr3, epsGrowth].filter(v => v != null);
  let growthScore = null;
  if(growthInputs.length){
    const avg = growthInputs.reduce((a,b) => a+b, 0) / growthInputs.length;
    growthScore = Math.max(0, Math.min(100, Math.round(50 + avg * 1.25)));
  }

  const qualitativeAvailable = false;
  let overallScore;
  if(valuationScore != null && financialScore != null){
    overallScore = Math.round(valuationScore * 0.5 + financialScore * 0.5);
  } else if(valuationScore != null){
    overallScore = valuationScore;
  } else if(financialScore != null){
    overallScore = financialScore;
  } else {
    overallScore = null;
  }

  const riskTag = riskScore >= 70 ? 'High' : riskScore >= 45 ? 'Moderate' : 'Low';
  const riskTagColor = riskScore >= 70 ? 'red' : riskScore >= 45 ? 'amber' : 'green';
  const growthTag = growthScore == null ? 'Unknown' : growthScore >= 70 ? 'Strong' : growthScore >= 45 ? 'Moderate' : 'Weak';
  const growthTagColor = growthScore == null ? 'amber' : growthScore >= 70 ? 'green' : growthScore >= 45 ? 'amber' : 'red';
  const overallTag = overallScore == null ? 'Unknown' : overallScore >= 65 ? 'Attractive on checklist' : overallScore >= 45 ? 'Mixed picture' : 'Weak on checklist';

  const name = (profile && profile.companyName) || (quote && quote.name) || ticker;
  const sector = (profile && profile.sector) || 'n/a';
  const industry = (profile && profile.industry) || 'n/a';
  const description = (profile && profile.description) || 'No company description available from the data source.';
  const exchange = (profile && profile.exchange) || (quote && quote.exchange) || '';
  const symbol = (quote && quote.symbol) || (profile && profile.symbol) || ticker;

  const deepDive = buildGenericDeepDive(name, sector, industry, description, valuationScore, financialScore);
  const finalAnalysis = buildGenericFinalAnalysis(name, riskScore, growthScore, overallScore, redCount, countedTotal, beta, rev1yr, epsGrowth, valuationScore, financialScore);

  return {
    ticker: symbol,
    name,
    live: true,
    headerStatusHTML: `Live-Tiefenanalyse: ${name} (${exchange}: ${symbol}) · Mkt Cap ${fmtMoney(marketCap)} · Quelle: Financial Modeling Prep (Live-Abruf)`,
    price: fmtPrice(price),
    priceChange: (changePct != null ? (changePct >= 0 ? '▲ ' : '▼ ') + changePct.toFixed(2) + '% heute' : ''),
    gauges: {
      risk:    { value:riskScore, tag:riskTag, tagColor:riskTagColor, color: riskTagColor==='red'?'#ef4444':riskTagColor==='amber'?'#f59e0b':'#22c55e',
        desc:`Automatically computed proxy: ${redCount} of ${countedTotal} checklist metrics miss their ideal range${beta!=null?`, beta ${beta.toFixed(2)}`:''}. Not a fundamental risk judgement — no qualitative research available for this ticker.` },
      growth:  { value: growthScore == null ? 0 : growthScore, tag:growthTag, tagColor:growthTagColor, color: growthTagColor==='green'?'#22c55e':growthTagColor==='amber'?'#f59e0b':'#ef4444',
        desc: growthScore == null ? 'Not enough growth data returned by the API to compute a proxy.' :
          `Based on revenue growth (${rev1yr!=null?rev1yr.toFixed(1)+'%':'n/a'}), 3-yr revenue CAGR (${revCagr3!=null?revCagr3.toFixed(1)+'%':'n/a'}), and EPS growth (${epsGrowth!=null?epsGrowth.toFixed(1)+'%':'n/a'}).` },
      overall: { value: overallScore == null ? 0 : overallScore, tag:overallTag, tagColor:'blue', color:'#3b82f6',
        desc: `Weighted from Valuation Fit (${valuationScore ?? 'n/a'}/100) and Financial Health & Growth (${financialScore ?? 'n/a'}/100), 50/50 — no qualitative score available for this ticker, so weighting was redistributed from the usual 35/35/30.` }
    },
    kpis: [
      { label:'Price', value: fmtPrice(price) },
      { label:'Market Cap', value: fmtMoney(marketCap) },
      { label:'P/E (TTM)', value: fmtRatio(pe, 'x') },
      { label:'Fwd P/E', value: fmtRatio(fwdPe, 'x') },
      { label:'PEG', value: fmtRatio(peg) },
      { label:'Revenue (latest FY)', value: fmtMoney(revenueTTM) },
      { label:'EPS (latest FY)', value: eps != null ? '$'+eps.toFixed(2) : 'n/a' },
      { label:'Beta', value: beta != null ? beta.toFixed(2) : 'n/a' }
    ],
    scoreBreakdown: { valuation: valuationScore, financial: financialScore, qualitative: null, overall: overallScore, qualitativeAvailable: false },
    groups: { valuation: valuationCards, margins: marginCards, growth: growthCards },
    deepDive,
    finalAnalysis
  };
}

function buildGenericDeepDive(name, sector, industry, description, valuationScore, financialScore){
  const researchNote = `This section has not been manually researched for <strong>${name}</strong> — it is only fully written out for <strong>DELL</strong>, <strong>HIMS</strong>, <strong>MSTR</strong>, and <strong>CRCL</strong> as worked examples. Live tickers only get the checklist numbers above plus this company snapshot.`;
  return [
    { title: `Business Model — How ${name} Makes Money`, html: `
      <p>${description}</p>
      <p><strong>Sector:</strong> ${sector} &nbsp;·&nbsp; <strong>Industry:</strong> ${industry}</p>
      <p style="color:var(--muted);font-size:0.85rem;">Sourced automatically from the Financial Modeling Prep company profile — not hand-edited.</p>
    `},
    { title: 'Moat &amp; Competition', html: `<p>${researchNote} Top-3 competitors and any patent/technology edge would need manual research to fill in here.</p>` },
    { title: 'Catalysts — Next 12 Months', html: `<p>${researchNote} Upcoming product launches, regulatory approvals, or partnerships would need manual research to fill in here.</p>` },
    { title: 'Asymmetry Check', html: `
      <p>Computed from the checklist only: Valuation Fit ${valuationScore ?? 'n/a'}/100, Financial Health &amp; Growth ${financialScore ?? 'n/a'}/100. A real floor-vs-ceiling judgement needs qualitative research into business-model resilience that isn't automated here.</p>
    `},
    { title: 'Deals, Backlog &amp; Major Partnerships', html: `<p>${researchNote} Disclosed deals, backlog, or partnerships with governments or major companies would need manual research to fill in here.</p>` },
    { title: 'Bull vs. Bear Case', html: `
      <div class="bb-tabs">
        <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
        <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
      </div>
      <div class="bb-panel bull active"><p>${researchNote} No researched bull case is available yet for ${name}.</p></div>
      <div class="bb-panel bear"><p>${researchNote} No researched bear case is available yet for ${name}.</p></div>
    `}
  ];
}

function buildGenericFinalAnalysis(name, riskScore, growthScore, overallScore, redCount, countedTotal, beta, rev1yr, epsGrowth, valuationScore, financialScore){
  const verdict = overallScore == null ? 'Verdict: Not enough data' :
    overallScore >= 65 ? 'Verdict: Attractive on checklist' :
    overallScore >= 45 ? 'Verdict: Mixed picture' : 'Verdict: Weak on checklist';
  const paragraph = `${name} was scored automatically from live Financial Modeling Prep data against the same checklist used for DELL, HIMS, MSTR, CRCL, and CRWV. ${countedTotal} of the 18 checklist metrics returned usable data; ${redCount} of them miss their ideal range. Valuation Fit came out at ${valuationScore ?? 'n/a'}/100 and Financial Health &amp; Growth at ${financialScore ?? 'n/a'}/100, blended 50/50 into the Overall Score since no qualitative (moat/competition/catalysts) research is available for this ticker yet — only DELL, HIMS, MSTR, CRCL, and CRWV have that hand-written. Treat this as a quantitative screen, not a full investment thesis.`;
  return {
    verdict, verdictColor:'blue', paragraph,
    columns: [
      { title:`Why the Risk Score is ${riskScore}/100`, items:[
        `${redCount} of ${countedTotal} checklist metrics miss their ideal range`,
        beta != null ? `Beta: ${beta.toFixed(2)}` : 'Beta not available',
        'Formulaic proxy — no qualitative risk research available'
      ]},
      { title:`Why Growth Potential is ${growthScore ?? 'n/a'}/100`, items:[
        rev1yr != null ? `Revenue growth (1yr): ${rev1yr.toFixed(1)}%` : 'Revenue growth: n/a',
        epsGrowth != null ? `EPS growth (YoY): ${epsGrowth.toFixed(1)}%` : 'EPS growth: n/a',
        'Formulaic proxy from growth metrics only'
      ]},
      { title:`Why the Overall Score is ${overallScore ?? 'n/a'}/100`, items:[
        `Valuation Fit: ${valuationScore ?? 'n/a'}/100`,
        `Financial Health &amp; Growth: ${financialScore ?? 'n/a'}/100`,
        'Qualitative score unavailable — weighting redistributed to 50/50'
      ]}
    ]
  };
}

// ---- AI Analysis Library (localStorage-backed) ----
const AI_LIBRARY_KEY = 'ai_ticker_library';
function getLibrary(){
  try{ return JSON.parse(localStorage.getItem(AI_LIBRARY_KEY) || '{}'); }
  catch(e){ return {}; }
}
function saveToLibrary(ticker, report){
  const lib = getLibrary();
  lib[ticker] = report;
  try{ localStorage.setItem(AI_LIBRARY_KEY, JSON.stringify(lib)); }
  catch(e){ console.warn('Bibliothek konnte nicht gespeichert werden (localStorage voll?):', e); }
}
function getLibraryReport(ticker){ return getLibrary()[ticker] || null; }
function getLibraryTickers(){ return Object.keys(getLibrary()); }
function removeFromLibrary(ticker){
  const lib = getLibrary();
  delete lib[ticker];
  localStorage.setItem(AI_LIBRARY_KEY, JSON.stringify(lib));
}

// ---- Anthropic API key storage ----
const ANTHROPIC_KEY_STORAGE = 'anthropic_api_key';
function getAnthropicKey(){ return localStorage.getItem(ANTHROPIC_KEY_STORAGE) || ''; }
function setAnthropicKey(k){ localStorage.setItem(ANTHROPIC_KEY_STORAGE, k); }

// ---- Convert AI report's plain-text deepDive sections to HTML ----
function transformAIDeepDive(sections){
  return sections.map(s => {
    if(s.html) return s;
    if('bullText' in s || 'bearText' in s){
      return { title: s.title, html: `
        <div class="bb-tabs">
          <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
          <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
        </div>
        <div class="bb-panel bull active"><p>${(s.bullText||'').replace(/\n/g,'<br>')}</p></div>
        <div class="bb-panel bear"><p>${(s.bearText||'').replace(/\n/g,'<br>')}</p></div>
      `};
    }
    const paras = (s.text||'').trim().split(/\n\n+/).map(p=>p.trim()).filter(Boolean);
    const html = paras.map(p => {
      const lines = p.split('\n').map(l=>l.trim()).filter(Boolean);
      if(lines.length > 1 && lines.every(l=>/^[-•*]/.test(l))){
        return '<ul>'+lines.map(l=>`<li>${l.replace(/^[-•*]\s*/,'')}</li>`).join('')+'</ul>';
      }
      return `<p>${p.replace(/\n/g,'<br>')}</p>`;
    }).join('');
    return { title: s.title, html };
  });
}

// ---- Build a report via Claude API (fallback for tickers FMP can't serve) ----
async function buildAIReport(ticker){
  const key = getAnthropicKey();
  if(!key) throw new Error('NO_ANTHROPIC_KEY');

  const prompt = `Analyze the publicly traded stock with ticker "${ticker}" and return a structured investment analysis as a single JSON object.

SCORING RULES — apply mechanically:
Three metric types: "range" (green=inside[min,max], amber=inside[min±25%×range], red=outside), "floor" (green≥min, amber≥min×0.7, red<min×0.7), "ceiling" (green≤max, amber≤max×1.5, red>max×1.5).
Points: green=100, amber=50, red=0. Status "na" = excluded from average.

VALUATION (7 cards):
P/E TTM: range 20-40 | Fwd P/E: range 20-30 | PEG: range 0.5-1.5 | P/B: range 0.5-1.5 | P/S: range 1.0-5.0 | EV/EBITDA: range 10-20 | P/FCF: ceiling 10

MARGINS (6 cards — 5 scored + 1 context):
Gross margin %: range 20-50 | Operating margin %: range 10-30 | Net margin %: range 5-20 | EBITDA margin %: floor 20 | FCF margin %: floor 10 | 6th card = balance sheet / liquidity context, assign green/amber/red by judgment, IS counted in score.

GROWTH (6 cards):
Revenue growth 1yr %: floor 20 | Revenue CAGR 3yr %: floor 20 | Revenue CAGR 5yr %: floor 20 | EPS growth YoY %: floor 20 | ROE %: floor 12 | ROA %: floor 5

valuationScore = round(total_pts / scored_count) for 7 valuation cards
financialScore = round(total_pts / scored_count) for all 12 margin+growth cards (context card included by its color)
qualitativeScore = 0–100, your judgment on moat strength, competitive position, and near-term catalyst quality
overall = round(valuationScore×0.35 + financialScore×0.35 + qualitativeScore×0.30)

IMPORTANT:
- Use "na" only when the metric is genuinely unavailable (e.g. negative denominator makes ratio undefined, or no data exists), not for poor scores.
- Gauge overall.value must equal the calculated scoreBreakdown.overall integer.
- Text in deepDive "text" fields and final paragraph should be in English.
- If you don't recognize ticker "${ticker}", set name to "Unknown: ${ticker}" and explain in finalAnalysis.paragraph.
- Prefix uncertain figures with "~". All price/market cap values are approximate training-data estimates.

Return ONLY valid JSON (no markdown, no extra text):
{
  "name": "Full legal company name",
  "headerStatusHTML": "KI-Tiefenanalyse: Full Name (EXCHANGE: ${ticker}) · Mkt Cap ~$XB · Quelle: Claude-Trainingswissen (Stand ca. Q3 2025)",
  "price": "~$XX (Trainingsdaten — bitte live verifizieren)",
  "priceChange": "52-Wo.-Bereich ca. $XX – $XX (Trainingsdaten)",
  "gauges": {
    "risk": {"value": INT_0_100, "tag": "Low|Moderate|Moderate–High|High|Very High", "tagColor": "green|amber|red", "color": "#22c55e|#f59e0b|#ef4444", "desc": "2-sentence risk explanation citing the 2-3 biggest drivers."},
    "growth": {"value": INT_0_100, "tag": "Weak|Moderate|Strong", "tagColor": "red|amber|green", "color": "#ef4444|#f59e0b|#22c55e", "desc": "2-sentence growth explanation."},
    "overall": {"value": INT_EQUAL_TO_SCOREBREAKDOWN_OVERALL, "tag": "Sell / ...|Hold / ...|Buy / ...", "tagColor": "red|amber|blue", "color": "#ef4444|#f59e0b|#3b82f6", "desc": "2-sentence overall summary."}
  },
  "kpis": [
    {"label": "Price", "value": "~$XX"},
    {"label": "Market Cap", "value": "~$XB"},
    {"label": "P/E (TTM)", "value": "XXx or N/A"},
    {"label": "Fwd P/E", "value": "~XXx"},
    {"label": "Revenue (TTM)", "value": "~$XB"},
    {"label": "EPS (TTM)", "value": "$X.XX"},
    {"label": "Gross Margin", "value": "~XX%"},
    {"label": "FCF Margin", "value": "~XX%"}
  ],
  "scoreBreakdown": {"valuation": INT, "financial": INT, "qualitative": INT, "overall": INT, "qualitativeAvailable": true},
  "groups": {
    "valuation": [
      {"label": "P/E Ratio (TTM)", "status": "green|amber|red|na", "value": "XXx", "ideal": "Ideal: 20 – 40", "note": "1-2 sentence context note."},
      {"label": "Forward P/E", "status": "...", "value": "...", "ideal": "Ideal: 20 – 30", "note": "..."},
      {"label": "PEG Ratio", "status": "...", "value": "...", "ideal": "Ideal: 0.5 – 1.5", "note": "..."},
      {"label": "P/B Ratio", "status": "...", "value": "...", "ideal": "Ideal: 0.5 – 1.5", "note": "..."},
      {"label": "P/S Ratio", "status": "...", "value": "...", "ideal": "Ideal: 1.0 – 5.0", "note": "..."},
      {"label": "EV/EBITDA", "status": "...", "value": "...", "ideal": "Ideal: 10 – 20", "note": "..."},
      {"label": "P/FCF Ratio", "status": "...", "value": "...", "ideal": "Ideal: Below 10", "note": "..."}
    ],
    "margins": [
      {"label": "Gross Profit Margin", "status": "...", "value": "XX%", "ideal": "Ideal: 20% – 50%", "note": "..."},
      {"label": "Operating Margin", "status": "...", "value": "XX%", "ideal": "Ideal: 10% – 30%", "note": "..."},
      {"label": "Net Profit Margin", "status": "...", "value": "XX%", "ideal": "Ideal: 5% – 20%", "note": "..."},
      {"label": "EBITDA Margin", "status": "...", "value": "XX%", "ideal": "Ideal: 20%+", "note": "..."},
      {"label": "FCF Margin", "status": "...", "value": "XX%", "ideal": "Ideal: 10% – 15%+", "note": "..."},
      {"label": "Balance Sheet / Context", "status": "green|amber|red", "value": "...", "ideal": "Context metric (no checklist range)", "note": "..."}
    ],
    "growth": [
      {"label": "Revenue Growth (1-yr)", "status": "...", "value": "XX%", "ideal": "Ideal: 20%+", "note": "..."},
      {"label": "Revenue CAGR (3-yr)", "status": "...", "value": "XX%", "ideal": "Ideal: 20%+", "note": "..."},
      {"label": "Revenue CAGR (5-yr)", "status": "...", "value": "XX%", "ideal": "Ideal: 20%+", "note": "..."},
      {"label": "EPS Growth (YoY)", "status": "...", "value": "...", "ideal": "Ideal: 20%+", "note": "..."},
      {"label": "Return on Equity", "status": "...", "value": "XX%", "ideal": "Ideal: 12% – 20%+", "note": "..."},
      {"label": "Return on Assets", "status": "...", "value": "XX%", "ideal": "Ideal: 5% – 10%+", "note": "..."}
    ]
  },
  "deepDive": [
    {"title": "Business Model — How [CompanyShortName] Makes Money", "text": "3-4 paragraph description including revenue streams and business model mechanics."},
    {"title": "Moat & Competition", "text": "Competitive analysis. Include a description of exactly 3 top competitors and their positioning vs this company. Then give an overall moat assessment."},
    {"title": "Catalysts — Next 12 Months", "text": "Key near-term catalysts. Start each item on its own line with • symbol."},
    {"title": "Asymmetry Check", "text": "2-paragraph floor vs ceiling analysis of the risk/reward profile."},
    {"title": "Deals, Backlog & Major Partnerships", "text": "Key partnerships, contracts, backlog figures, or customer relationships. Start each item with • symbol."},
    {"title": "Bull vs. Bear Case", "bullText": "Bull case paragraph (3-5 sentences).", "bearText": "Bear case paragraph (3-5 sentences)."}
  ],
  "finalAnalysis": {
    "verdict": "Verdict: [Sell / Hold / Buy] / [Qualifier]",
    "verdictColor": "red|amber|blue",
    "paragraph": "300+ word final analysis tying together valuation, fundamentals, and qualitative story.",
    "columns": [
      {"title": "Why the Risk Score is XX/100", "items": ["Specific reason 1", "Specific reason 2", "Specific reason 3", "Specific reason 4"]},
      {"title": "Why Growth Potential is XX/100", "items": ["Specific reason 1", "Specific reason 2", "Specific reason 3", "Specific reason 4"]},
      {"title": "Why the Overall Score is XX/100", "items": ["Specific reason 1", "Specific reason 2", "Specific reason 3", "Specific reason 4"]}
    ]
  }
}`;

  // Try model IDs in order — newer versioned IDs first, legacy fallback last
  const MODELS_TO_TRY = ['claude-sonnet-4-6', 'claude-haiku-4-5-20251001', 'claude-3-5-sonnet-20241022'];

  let lastErr = null;
  for(const model of MODELS_TO_TRY){
    let res;
    try{
      res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model,
          max_tokens: 8000,
          system: 'You are a financial research assistant. Return only valid JSON with no markdown fences or extra text.',
          messages: [{ role: 'user', content: prompt }]
        })
      });
    } catch(fetchErr){
      // Network error (CORS, offline, etc.) — no point retrying other models
      const e = new Error('ANTHROPIC_ERROR');
      e.detail = fetchErr.message || 'Netzwerkfehler beim Erreichen der API';
      throw e;
    }

    if(res.ok){
      const data = await res.json();
      const rawText = (data.content?.[0]?.text || '').trim();
      const jsonStr = rawText.replace(/^```(?:json)?\s*/,'').replace(/\s*```$/,'').trim();
      let report;
      try{ report = JSON.parse(jsonStr); }
      catch(e){ throw new Error('AI_PARSE_ERROR'); }
      if(report.deepDive) report.deepDive = transformAIDeepDive(report.deepDive);
      report.ticker = ticker;
      report.live = false;
      report.aiGenerated = true;
      return report;
    }

    // Non-OK response — extract the actual error from the body
    let errBody = {};
    try{ errBody = await res.json(); } catch(e){}
    const errMsg = errBody?.error?.message || errBody?.message || `HTTP ${res.status}`;

    if(res.status === 401 || /invalid.*key|authentication failed/i.test(errMsg)){
      throw new Error('BAD_ANTHROPIC_KEY');
    }
    if(res.status === 429 || /rate.?limit|overload/i.test(errMsg)){
      throw new Error('ANTHROPIC_RATE_LIMIT');
    }
    if(res.status === 404 || /model.*not.*found|not.*found.*model/i.test(errMsg)){
      // Model not found — try next in list
      lastErr = errMsg;
      continue;
    }

    // Any other error is terminal (wrong permissions, bad request format, etc.)
    const e = new Error('ANTHROPIC_ERROR');
    e.detail = errMsg;
    throw e;
  }

  // All model IDs exhausted
  const e = new Error('ANTHROPIC_ERROR');
  e.detail = `Kein verfügbares Modell gefunden. Letzter Fehler: ${lastErr}`;
  throw e;
}
