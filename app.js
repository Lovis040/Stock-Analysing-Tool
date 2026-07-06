// ---- Render a report object (from data.js DELL_REPORT or engine.js buildLiveReport) ----
function tagStyle(color){
  return {
    green: 'background:var(--green-bg);color:var(--green);',
    amber: 'background:var(--amber-bg);color:var(--amber);',
    red:   'background:var(--red-bg);color:var(--red);',
    blue:  'background:rgba(59,130,246,0.15);color:#60a5fa;'
  }[color] || 'background:rgba(59,130,246,0.15);color:#60a5fa;';
}

function gaugeBlock(id, g, label){
  return `
    <div class="gauge-card">
      <div class="gauge" id="gauge-${id}" style="--gcolor:${g.color};"><span class="gval" id="val-${id}">0</span><span class="gmax">/100</span></div>
      <div class="gauge-label">${label}</div>
      <div class="gauge-tag" style="${tagStyle(g.tagColor)}">${g.tag}</div>
      <div class="gauge-desc">${g.desc}</div>
    </div>`;
}

function metricCardHTML(c){
  return `
    <div class="metric-card ${c.status}" data-status="${c.status}">
      <div class="mc-top"><span class="mc-label">${c.label}</span><span class="mc-tag">${tagFor(c.status)}</span></div>
      <div class="mc-val">${c.value}</div>
      <div class="mc-ideal">${c.ideal}</div>
      <div class="mc-note">${c.note}</div>
    </div>`;
}

function scoreBarHTML(report){
  const sb = report.scoreBreakdown;
  if(sb.qualitativeAvailable){
    return `
      <div class="score-bar-item">
        <div class="score-bar-top"><span class="sb-name">Valuation Fit <span class="sb-weight">(35% weight)</span></span><span class="sb-val">${sb.valuation}/100</span></div>
        <div class="bar-track"><div class="bar-fill ${barColor(sb.valuation)}" id="sb-bar-1"></div></div>
      </div>
      <div class="score-bar-item">
        <div class="score-bar-top"><span class="sb-name">Financial Health &amp; Growth <span class="sb-weight">(35% weight)</span></span><span class="sb-val">${sb.financial}/100</span></div>
        <div class="bar-track"><div class="bar-fill ${barColor(sb.financial)}" id="sb-bar-2"></div></div>
      </div>
      <div class="score-bar-item">
        <div class="score-bar-top"><span class="sb-name">Qualitative — Moat, Catalysts &amp; Asymmetry <span class="sb-weight">(30% weight)</span></span><span class="sb-val">${sb.qualitative}/100</span></div>
        <div class="bar-track"><div class="bar-fill ${barColor(sb.qualitative)}" id="sb-bar-3"></div></div>
      </div>
      <div class="overall-line"><span class="ol-label">Weighted Overall Score</span><span class="ol-score" style="color:#60a5fa;">${sb.overall}/100</span></div>
    `;
  }
  return `
    <div class="score-bar-item">
      <div class="score-bar-top"><span class="sb-name">Valuation Fit <span class="sb-weight">(50% weight)</span></span><span class="sb-val">${sb.valuation ?? 'n/a'}/100</span></div>
      <div class="bar-track"><div class="bar-fill ${sb.valuation==null?'grey':barColor(sb.valuation)}" id="sb-bar-1"></div></div>
    </div>
    <div class="score-bar-item">
      <div class="score-bar-top"><span class="sb-name">Financial Health &amp; Growth <span class="sb-weight">(50% weight)</span></span><span class="sb-val">${sb.financial ?? 'n/a'}/100</span></div>
      <div class="bar-track"><div class="bar-fill ${sb.financial==null?'grey':barColor(sb.financial)}" id="sb-bar-2"></div></div>
    </div>
    <div class="score-bar-item">
      <div class="score-bar-top"><span class="sb-name">Qualitative — Moat, Catalysts &amp; Asymmetry <span class="sb-weight">(not available)</span></span><span class="sb-val">n/a</span></div>
      <div class="bar-track"><div class="bar-fill grey" id="sb-bar-3"></div></div>
    </div>
    <div class="overall-line"><span class="ol-label">Weighted Overall Score</span><span class="ol-score" style="color:#60a5fa;">${sb.overall ?? 'n/a'}/100</span></div>
    <div class="score-foot-note">No qualitative research available for this ticker — weighting was redistributed 50/50 across Valuation Fit and Financial Health &amp; Growth.</div>
  `;
}
function barColor(score){ if(score==null) return 'grey'; return score>=70?'green':score>=40?'amber':'red'; }

function accordionHTML(items){
  return items.map((item, i) => `
    <div class="accordion-item${i===0?' open':''}">
      <div class="accordion-head"><h3><span class="num">${i+1}</span>${item.title}</h3><span class="chev">▼</span></div>
      <div class="accordion-body" style="${i===0?'':''}"><div class="accordion-body-inner">${item.html}</div></div>
    </div>`).join('');
}

function finalAnalysisHTML(fa){
  return `
    <span class="verdict-pill" style="${tagStyle(fa.verdictColor)}">${fa.verdict}</span>
    <p>${fa.paragraph}</p>
    <div class="summary-grid">
      ${fa.columns.map(col => `
        <div class="summary-col">
          <h4>${col.title}</h4>
          <ul>${col.items.map(it => `<li>${it}</li>`).join('')}</ul>
        </div>`).join('')}
    </div>
  `;
}

function renderReport(report){
  const root = document.getElementById('report-root');
  const savedDate = report.savedAt ? ` · Gespeichert am ${report.savedAt}` : '';
  const aiBanner = report.aiGenerated ? `
    <div class="ai-banner">
      🤖 <strong>KI-generierte Analyse${savedDate}</strong> — Claude-Trainingswissen (Stand ca. Q3 2025), <em>keine Live-Daten</em>. Preise sind Schätzungen — bitte verifizieren.
      <button class="ai-export-btn" id="ai-export-btn" type="button">📋 Als Code exportieren</button>
    </div>` : '';
  root.innerHTML = `
    ${aiBanner}
    <section class="hero">
      <h2 class="section-title">Snapshot</h2>
      <p class="section-sub">Composite scores derived from the checklist below — not a price target, just a structured read of valuation, fundamentals, and qualitative story.</p>
      <div class="gauge-row">
        ${gaugeBlock('risk', report.gauges.risk, 'Risk Score')}
        ${gaugeBlock('growth', report.gauges.growth, 'Growth Potential')}
        ${gaugeBlock('overall', report.gauges.overall, 'Overall Score')}
      </div>
    </section>

    <section style="padding-top:0;">
      <div class="kpi-strip">
        ${report.kpis.map(k => `<div class="kpi"><div class="k-label">${k.label}</div><div class="k-val">${k.value}</div></div>`).join('')}
      </div>
    </section>

    <section>
      <h2 class="section-title">Score Breakdown</h2>
      <p class="section-sub">${report.scoreBreakdown.qualitativeAvailable ? 'Overall Score is a weighted blend: Valuation 35% · Financial Health &amp; Growth 35% · Qualitative (Moat / Catalysts / Asymmetry) 30%.' : 'Overall Score normally blends Valuation 35% / Financial Health &amp; Growth 35% / Qualitative 30% — qualitative research is unavailable for this ticker, so weighting is redistributed 50/50.'}</p>
      ${scoreBarHTML(report)}
    </section>

    <section>
      <h2 class="section-title">Checklist vs. Ideal Range</h2>
      <p class="section-sub">Click a filter to isolate beats, cautions, or misses across every metric.</p>
      <div class="legend">
        <span><i class="dot green"></i> Beats / inside ideal range</span>
        <span><i class="dot amber"></i> Borderline — caution</span>
        <span><i class="dot red"></i> Misses ideal range</span>
        <span><i class="dot na"></i> No data</span>
      </div>
      <div class="filters">
        <button class="filter-btn active" data-f="all">All Metrics</button>
        <button class="filter-btn" data-f="green">Beats</button>
        <button class="filter-btn" data-f="amber">Caution</button>
        <button class="filter-btn" data-f="red">Misses</button>
      </div>

      <div class="grid-title">📊 Valuation</div>
      <div class="grid6">${report.groups.valuation.map(metricCardHTML).join('')}</div>

      <div class="grid-title">🩺 Financial Health — Margins</div>
      <div class="grid6">${report.groups.margins.map(metricCardHTML).join('')}</div>

      <div class="grid-title">📈 Growth &amp; Returns</div>
      <div class="grid6">${report.groups.growth.map(metricCardHTML).join('')}</div>
    </section>

    <section>
      <h2 class="section-title">Deep Dive</h2>
      <p class="section-sub">Click each item to expand.</p>
      ${accordionHTML(report.deepDive)}
    </section>

    <section>
      <h2 class="section-title">Final Analysis</h2>
      <div class="summary-box">${finalAnalysisHTML(report.finalAnalysis)}</div>
    </section>
  `;

  document.getElementById('status-placeholder').style.display = 'none';
  root.style.display = '';

  // bind AI export button
  const exportBtn = root.querySelector('#ai-export-btn');
  if(exportBtn) exportBtn.addEventListener('click', () => exportReportCode(report));

  // header
  const priceBlock = document.getElementById('header-price-block');
  priceBlock.style.display = '';
  document.getElementById('header-price').textContent = report.price;
  document.getElementById('header-chg').textContent = report.priceChange || '';
  document.getElementById('header-status').innerHTML = report.headerStatusHTML;

  // gauges
  animateGauge('gauge-risk', 'val-risk', report.gauges.risk.value, report.gauges.risk.color);
  animateGauge('gauge-growth', 'val-growth', report.gauges.growth.value, report.gauges.growth.color);
  animateGauge('gauge-overall', 'val-overall', report.gauges.overall.value, report.gauges.overall.color);

  // score bars
  setTimeout(() => {
    ['sb-bar-1','sb-bar-2','sb-bar-3'].forEach(id => {
      const el = document.getElementById(id);
      if(!el) return;
      const pctMap = { 'sb-bar-1': report.scoreBreakdown.valuation, 'sb-bar-2': report.scoreBreakdown.financial, 'sb-bar-3': report.scoreBreakdown.qualitative };
      el.style.width = (pctMap[id] ?? 0) + '%';
    });
  }, 150);

  bindFilters();
  bindAccordion();
  bindBullBear();
}

function animateGauge(elId, valId, target, color){
  const el = document.getElementById(elId);
  const valEl = document.getElementById(valId);
  if(!el || !valEl) return;
  el.style.setProperty('--gcolor', color);
  const duration = 1100;
  const start = performance.now();
  function frame(now){
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = Math.round(target * eased);
    const angle = (target * eased / 100) * 360;
    el.style.background = `conic-gradient(${color} 0deg, ${color} ${angle}deg, #1e293b ${angle}deg, #1e293b 360deg)`;
    valEl.textContent = current;
    if(t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function bindFilters(){
  const filterBtns = document.querySelectorAll('#report-root .filter-btn');
  const allCards = document.querySelectorAll('#report-root .metric-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.f;
      allCards.forEach(card => {
        card.style.display = (f === 'all' || card.dataset.status === f) ? '' : 'none';
      });
    });
  });
}

function bindAccordion(){
  const items = document.querySelectorAll('#report-root .accordion-item');
  items.forEach(item => {
    const head = item.querySelector('.accordion-head');
    const body = item.querySelector('.accordion-body');
    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.accordion-body').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
  if(items.length){
    const first = items[0];
    first.classList.add('open');
    const body = first.querySelector('.accordion-body');
    requestAnimationFrame(() => { body.style.maxHeight = body.scrollHeight + 'px'; });
  }
}

function bindBullBear(){
  document.querySelectorAll('#report-root .bb-tabs').forEach(tabGroup => {
    const tabs = tabGroup.querySelectorAll('.bb-tab');
    const panels = tabGroup.parentElement.querySelectorAll('.bb-panel');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        tabGroup.parentElement.querySelector('.bb-panel.' + tab.dataset.tab).classList.add('active');
        const acc = tabGroup.closest('.accordion-item');
        if(acc && acc.classList.contains('open')){
          const body = acc.querySelector('.accordion-body');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  });
}

// ---- Status placeholder (idle / loading / error) ----
function showStatus(state, opts){
  opts = opts || {};
  document.getElementById('report-root').style.display = 'none';
  document.getElementById('header-price-block').style.display = 'none';
  const ph = document.getElementById('status-placeholder');
  ph.style.display = '';
  const title = document.getElementById('status-title');
  const text = document.getElementById('status-text');
  const btn = document.getElementById('status-example-btn');

  // always clear any previous icon/spinner, then re-insert the right one
  document.querySelector('#status-placeholder .no-report-icon')?.remove();
  document.querySelector('#status-placeholder .spinner')?.remove();
  const iconMap = { idle:'🔍', error:'⚠️', 'needs-key':'🔑', 'ai-loading':'🤖' };
  if(iconMap[state]){
    ph.insertAdjacentHTML('afterbegin', `<div class="no-report-icon">${iconMap[state]}</div>`);
  } else if(state === 'loading'){
    ph.insertAdjacentHTML('afterbegin', '<div class="spinner"></div>');
  }

  if(state === 'idle'){
    title.textContent = 'Noch keine Aktie ausgewählt';
    text.innerHTML = 'Suche oben nach einer Aktie. <strong>DELL</strong>, <strong>HIMS</strong>, <strong>MSTR</strong>, <strong>CRCL</strong> und <strong>CRWV</strong> sind als von Hand recherchierte Beispiele hinterlegt. Für alle anderen Aktien: bekannte Symbole werden live über FMP abgerufen — unbekannte werden automatisch mit Claude KI analysiert (Claude-API-Key erforderlich).';
    btn.style.display = '';
    document.getElementById('header-status').textContent = '🔍 Suche unten nach einer Aktie für eine Tiefenanalyse oder einen Live-Chart.';
  } else if(state === 'loading'){
    title.textContent = `Lade Live-Daten für ${opts.ticker || ''}…`;
    text.innerHTML = 'Rufe Quote, Profile, Ratios und Bilanzdaten von Financial Modeling Prep ab. Das kann ein paar Sekunden dauern.';
    btn.style.display = 'none';
    document.getElementById('header-status').textContent = `⏳ Lade ${opts.ticker || ''}…`;
  } else if(state === 'ai-loading'){
    title.textContent = `Claude analysiert ${opts.ticker || ''}…`;
    text.innerHTML = 'FMP hat diesen Ticker nicht gefunden. Claude wird jetzt eine Analyse aus dem Trainingswissen erstellen — das dauert ca. 15–30 Sekunden.';
    btn.style.display = 'none';
    document.getElementById('header-status').textContent = `🤖 KI-Analyse für ${opts.ticker || ''}…`;
  } else if(state === 'error'){
    title.textContent = `Konnte ${opts.ticker || 'die Aktie'} nicht laden`;
    text.innerHTML = opts.message || 'Unbekannter Fehler.';
    btn.style.display = '';
    document.getElementById('header-status').textContent = `⚠️ Fehler beim Laden von ${opts.ticker || ''}.`;
  } else if(state === 'needs-key'){
    title.textContent = 'API-Key benötigt';
    text.innerHTML = `Für eine Live-Tiefenanalyse von <strong>${opts.ticker || 'dieser Aktie'}</strong> trage oben einen FMP-API-Key ein — oder einen Claude-API-Key für eine KI-generierte Analyse. Die Beispiele <strong>DELL</strong>, <strong>HIMS</strong>, <strong>MSTR</strong>, <strong>CRCL</strong> und <strong>CRWV</strong> funktionieren ohne Key.`;
    btn.style.display = '';
    document.getElementById('header-status').textContent = '🔑 API-Key benötigt.';
  }
}

// ---- FMP API key UI ----
function refreshApiKeyRow(){
  const row = document.getElementById('api-key-row');
  row.style.display = getApiKey() ? 'none' : '';
}
document.getElementById('api-key-save-btn').addEventListener('click', () => {
  const val = document.getElementById('api-key-input').value.trim();
  if(!val) return;
  setApiKey(val);
  refreshApiKeyRow();
  document.getElementById('api-key-input').value = '';
});
document.getElementById('change-key-link').addEventListener('click', () => {
  const row = document.getElementById('api-key-row');
  row.style.display = '';
  document.getElementById('api-key-input').value = getApiKey();
  document.getElementById('api-key-input').focus();
});
refreshApiKeyRow();

// ---- Anthropic API key UI ----
function refreshAnthropicKeyRow(){
  document.getElementById('anthropic-key-row').style.display = getAnthropicKey() ? 'none' : '';
}
document.getElementById('anthropic-key-save-btn').addEventListener('click', () => {
  const val = document.getElementById('anthropic-key-input').value.trim();
  if(!val) return;
  setAnthropicKey(val);
  refreshAnthropicKeyRow();
  document.getElementById('anthropic-key-input').value = '';
});
document.getElementById('change-anthropic-key-link').addEventListener('click', () => {
  document.getElementById('anthropic-key-row').style.display = '';
  document.getElementById('anthropic-key-input').value = getAnthropicKey();
  document.getElementById('anthropic-key-input').focus();
});
refreshAnthropicKeyRow();

// ---- Top-level tabs (Analyse / TradingView Chart) ----
let currentTicker = null;
let currentTV = null;

function switchMainTab(tabName){
  document.querySelectorAll('.tab-nav .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.getElementById('panel-analysis').classList.toggle('active', tabName === 'analysis');
  document.getElementById('panel-chart').classList.toggle('active', tabName === 'chart');
  if(tabName === 'chart' && currentTV){
    renderTVWidget(currentTV);
  }
}
document.querySelectorAll('.tab-nav .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchMainTab(btn.dataset.tab));
});

// ---- TradingView widget (lazy-loaded) ----
let tvScriptLoaded = false;
function ensureTVScript(callback){
  if(tvScriptLoaded){ callback(); return; }
  const s = document.createElement('script');
  s.src = 'https://s3.tradingview.com/tv.js';
  s.onload = () => { tvScriptLoaded = true; callback(); };
  document.head.appendChild(s);
}
function renderTVWidget(tvSymbol){
  document.getElementById('tv-empty').style.display = 'none';
  document.getElementById('tv_chart_container').style.display = '';
  ensureTVScript(() => {
    const container = document.getElementById('tv_chart_container');
    container.innerHTML = '';
    new TradingView.widget({
      autosize: true,
      symbol: tvSymbol,
      interval: 'D',
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '1',
      locale: 'de_DE',
      toolbar_bg: '#131a26',
      enable_publishing: false,
      allow_symbol_change: true,
      hide_side_toolbar: false,
      container_id: 'tv_chart_container'
    });
    document.getElementById('tv-current-symbol').textContent = tvSymbol;
    document.querySelectorAll('.qp-btn[data-tv]').forEach(b => b.classList.toggle('active', b.dataset.tv === tvSymbol));
  });
}

// ---- Core: analyze a ticker (static DELL example, or live via Financial Modeling Prep) ----
async function analyzeTicker(rawTicker, opts){
  opts = opts || {};
  const ticker = (rawTicker || '').trim().toUpperCase();
  if(!ticker) return;
  currentTicker = ticker;
  currentTV = guessTVSymbol(ticker);

  if(opts.goToAnalysis) switchMainTab('analysis');
  if(opts.goToChart){ switchMainTab('chart'); }
  else if(document.getElementById('panel-chart').classList.contains('active')){
    renderTVWidget(currentTV);
  }

  if(STATIC_REPORTS[ticker]){
    renderReport(STATIC_REPORTS[ticker]);
    return;
  }

  // ---- Check AI library (localStorage) ----
  const libReport = getLibraryReport(ticker);
  if(libReport){
    renderReport(libReport);
    return;
  }

  // ---- Try FMP live data first ----
  // If no FMP key, jump straight to AI (if Anthropic key available) or show key prompt
  if(getApiKey()){
    showStatus('loading', { ticker });
    try{
      const report = await buildLiveReport(ticker);
      renderReport(report);
      return;
    } catch(err){
      const fmpFatal = err.message === 'BAD_KEY' || err.message === 'RATE_LIMIT' || err.message === 'API_ERROR';
      if(fmpFatal){
        let message = 'Unbekannter FMP-Fehler.';
        if(err.message === 'BAD_KEY') message = 'Der FMP-API-Key ist ungültig — bitte oben neu eintragen.';
        else if(err.message === 'RATE_LIMIT') message = 'FMP-Limit erreicht. Bitte später erneut versuchen.';
        else if(err.message === 'API_ERROR') message = 'Financial Modeling Prep hat einen Serverfehler zurückgegeben.';
        showStatus('error', { ticker, message });
        return;
      }
      // PLAN_RESTRICTED or NOT_FOUND → fall through to AI
    }
  }

  // ---- AI fallback via Claude API ----
  if(getAnthropicKey()){
    showStatus('ai-loading', { ticker });
    try{
      const report = await buildAIReport(ticker);
      report.savedAt = new Date().toLocaleDateString('de-DE');
      saveToLibrary(ticker, report);
      renderReport(report);
    } catch(err){
      let message = `Die KI-Analyse ist fehlgeschlagen${err.detail ? ': ' + err.detail : '.'}`;
      if(err.message === 'NO_ANTHROPIC_KEY') message = 'Kein Claude-API-Key hinterlegt — bitte oben im Feld „🤖 Claude-API-Key" eintragen.';
      else if(err.message === 'BAD_ANTHROPIC_KEY') message = 'Der Claude-API-Key wurde von Anthropic zurückgewiesen (401). Bitte Key oben neu eintragen und auf Tipp-/Leerzeichen-Fehler achten.';
      else if(err.message === 'ANTHROPIC_RATE_LIMIT') message = 'Anthropic-API-Limit erreicht. Bitte kurz warten und erneut versuchen.';
      else if(err.message === 'AI_PARSE_ERROR') message = `Claude hat für „${ticker}" kein auswertbares JSON zurückgegeben. Das Symbol könnte sehr unbekannt sein oder die Antwort war unvollständig — bitte nochmals versuchen.`;
      else if(err.message === 'ANTHROPIC_ERROR') message = `Anthropic-API-Fehler${err.detail ? ': ' + err.detail : ' — Details unbekannt.'}`;
      showStatus('error', { ticker, message });
    }
    return;
  }

  // ---- No keys at all ----
  showStatus('needs-key', { ticker });
  document.getElementById('api-key-row').style.display = '';
  document.getElementById('anthropic-key-row').style.display = '';
}

function guessTVSymbol(ticker){
  const known = { DELL:'NYSE:DELL', HIMS:'NYSE:HIMS', MSTR:'NASDAQ:MSTR', CRCL:'NYSE:CRCL', CRWV:'NASDAQ:CRWV', NVDA:'NASDAQ:NVDA', MSFT:'NASDAQ:MSFT', AAPL:'NASDAQ:AAPL', SMCI:'NASDAQ:SMCI', HPE:'NYSE:HPE' };
  return known[ticker] || ticker;
}

// ---- Quick-pick buttons (Chart tab) ----
document.querySelectorAll('.qp-btn[data-ticker]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('symbol-search').value = '';
    analyzeTicker(btn.dataset.ticker, { goToChart:true });
  });
});

// ---- "Beispiel ansehen" buttons ----
document.getElementById('status-example-btn').addEventListener('click', () => {
  document.getElementById('symbol-search').value = 'DELL';
  analyzeTicker('DELL', { goToAnalysis:true });
});
document.getElementById('status-example-btn-hims').addEventListener('click', () => {
  document.getElementById('symbol-search').value = 'HIMS';
  analyzeTicker('HIMS', { goToAnalysis:true });
});
document.getElementById('status-example-btn-mstr').addEventListener('click', () => {
  document.getElementById('symbol-search').value = 'MSTR';
  analyzeTicker('MSTR', { goToAnalysis:true });
});
document.getElementById('status-example-btn-crcl').addEventListener('click', () => {
  document.getElementById('symbol-search').value = 'CRCL';
  analyzeTicker('CRCL', { goToAnalysis:true });
});
document.getElementById('status-example-btn-crwv').addEventListener('click', () => {
  document.getElementById('symbol-search').value = 'CRWV';
  analyzeTicker('CRWV', { goToAnalysis:true });
});

// ---- Search bar ----
function doSymbolSearch(){
  const raw = document.getElementById('symbol-search').value.trim();
  if(!raw) return;
  analyzeTicker(raw, { goToAnalysis:true });
  closeTickerListPanel();
}
document.getElementById('search-btn').addEventListener('click', doSymbolSearch);
document.getElementById('symbol-search').addEventListener('keydown', e => {
  if(e.key === 'Enter') doSymbolSearch();
});

// ---- "Alle Aktien" picker panel ----
function tickerPickHTML(item){
  return `
    <button type="button" class="ticker-pick" data-ticker="${item.ticker}">
      <span class="tp-ticker">${item.ticker}</span>
      <span class="tp-name">${item.name}</span>
    </button>`;
}
function libTickerPickHTML(ticker, report){
  const name = (report.name || ticker).replace(/"/g,'&quot;');
  const date = report.savedAt ? ` · ${report.savedAt}` : '';
  return `
    <button type="button" class="ticker-pick" data-ticker="${ticker}">
      <span class="tp-ticker">${ticker}</span>
      <span class="tp-name">${name}${date}</span>
      <span class="tp-remove" data-remove="${ticker}" title="Aus Bibliothek entfernen">✕</span>
    </button>`;
}
function renderTickerListPanel(){
  const panel = document.getElementById('ticker-list-panel');
  const manual = KNOWN_TICKERS.filter(t => t.type === 'manual');
  const live   = KNOWN_TICKERS.filter(t => t.type === 'live');
  const lib    = getLibrary();
  const libKeys = Object.keys(lib);

  const libraryHTML = libKeys.length ? `
    <div class="ticker-list-group">
      <h4>📚 Bibliothek — KI-Analysen (lokal gespeichert)</h4>
      <div class="ticker-list-grid">${libKeys.map(t => libTickerPickHTML(t, lib[t])).join('')}</div>
    </div>` : '';

  panel.innerHTML = `
    ${libraryHTML}
    <div class="ticker-list-group">
      <h4>Von Hand recherchiert (immer verfügbar, kein API-Key nötig)</h4>
      <div class="ticker-list-grid">${manual.map(tickerPickHTML).join('')}</div>
    </div>
    <div class="ticker-list-group">
      <h4>Live über Financial Modeling Prep (kostenloser Plan, automatisch bewertet)</h4>
      <div class="ticker-list-grid">${live.map(tickerPickHTML).join('')}</div>
    </div>
    <p class="ticker-list-note">Bibliothek-Einträge werden lokal im Browser gespeichert. FMP-Symbole sind eine kuratierte Auswahl — der kostenlose Plan deckt weitere Ticker ab.</p>
  `;

  panel.querySelectorAll('.ticker-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      const ticker = btn.dataset.ticker;
      document.getElementById('symbol-search').value = ticker;
      analyzeTicker(ticker, { goToAnalysis:true });
      closeTickerListPanel();
    });
  });

  panel.querySelectorAll('.tp-remove').forEach(x => {
    x.addEventListener('click', e => {
      e.stopPropagation();
      removeFromLibrary(x.dataset.remove);
      renderTickerListPanel();
    });
  });
}
function closeTickerListPanel(){
  document.getElementById('ticker-list-panel').classList.remove('open');
  document.getElementById('toggle-ticker-list-btn').classList.remove('active');
}
renderTickerListPanel();
document.getElementById('toggle-ticker-list-btn').addEventListener('click', () => {
  const panel = document.getElementById('ticker-list-panel');
  const btn = document.getElementById('toggle-ticker-list-btn');
  const willOpen = !panel.classList.contains('open');
  if(willOpen) renderTickerListPanel(); // refresh library list on open
  panel.classList.toggle('open', willOpen);
  btn.classList.toggle('active', willOpen);
});

// ---- Export report as data.js code snippet ----
function exportReportCode(report){
  const btn = document.getElementById('ai-export-btn');
  const varName = report.ticker.replace(/[^A-Z0-9]/gi,'_') + '_REPORT';
  const clean = Object.assign({}, report);
  delete clean.savedAt; // ephemeral metadata, not needed in static code
  const snippet =
`// ── Paste into data.js BEFORE the STATIC_REPORTS line ────────────────────
const ${varName} = ${JSON.stringify(clean, null, 2)};

// ── Then add to STATIC_REPORTS ────────────────────────────────────────────
// ${report.ticker}: ${varName}`;
  navigator.clipboard.writeText(snippet).then(() => {
    if(btn){ btn.textContent = '✓ Kopiert!'; btn.classList.add('copied'); }
    setTimeout(() => {
      if(btn){ btn.textContent = '📋 Als Code exportieren'; btn.classList.remove('copied'); }
    }, 2500);
  }).catch(() => {
    alert('Zwischenablage nicht verfügbar. Bitte manuell kopieren:\n\n' + snippet.slice(0, 200) + '…');
  });
}

// ---- Initial state ----
showStatus('idle');
