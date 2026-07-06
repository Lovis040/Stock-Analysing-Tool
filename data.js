// ---- Ideal-range checklist config (shared by static + live reports) ----
const IDEAL_RANGES = {
  pe:        { type:'range',   min:20, max:40, label:'Ideal: 20 – 40' },
  fwdPe:     { type:'range',   min:20, max:30, label:'Ideal: 20 – 30' },
  peg:       { type:'range',   min:0.5, max:1.5, label:'Ideal: 0.5 – 1.5' },
  pb:        { type:'range',   min:0.5, max:1.5, label:'Ideal: 0.5 – 1.5' },
  ps:        { type:'range',   min:1.0, max:5.0, label:'Ideal: 1.0 – 5.0' },
  evEbitda:  { type:'range',   min:10, max:20, label:'Ideal: 10 – 20' },
  pfcf:      { type:'ceiling', max:10, unit:'x', label:'Ideal: Below 10' },
  grossMargin:     { type:'range', min:20, max:50, unit:'%', label:'Ideal: 20% – 50%' },
  operatingMargin: { type:'range', min:10, max:30, unit:'%', label:'Ideal: 10% – 30%' },
  netMargin:       { type:'range', min:5,  max:20, unit:'%', label:'Ideal: 5% – 20%' },
  ebitdaMargin:    { type:'floor', min:20, unit:'%', label:'Ideal: 20%+' },
  fcfMargin:       { type:'floor', min:10, unit:'%', label:'Ideal: 10% – 15%+' },
  rev1yr:    { type:'floor', min:20, unit:'%', label:'Ideal: 20%+' },
  revCagr3:  { type:'floor', min:20, unit:'%', label:'Ideal: 20%+' },
  revCagr5:  { type:'floor', min:20, unit:'%', label:'Ideal: 20%+' },
  epsGrowth: { type:'floor', min:20, unit:'%', label:'Ideal: 20%+' },
  roe:       { type:'floor', min:12, unit:'%', label:'Ideal: 12% – 20%+' },
  roa:       { type:'floor', min:5,  unit:'%', label:'Ideal: 5% – 10%+' }
};

// ---- DELL: hand-researched example report (static, no API call) ----
const DELL_REPORT = {
  ticker: 'DELL',
  name: 'Dell Technologies Inc.',
  live: false,
  headerStatusHTML: 'Tiefenanalyse: Dell Technologies Inc. (NYSE: DELL) · Mkt Cap $264.6B · Daten Stand Mitte Juni 2026 (Yahoo Finance, stockanalysis.com, GuruFocus, Unternehmensberichte)',
  price: '$409.50',
  priceChange: '▲ AI server re-rating, 52-wk +253%',

  gauges: {
    risk:    { value:64, tag:'Moderate–High', tagColor:'amber', color:'#ef4444',
      desc:"Negative book equity, thin hardware margins, fierce AI-server competition, and order lumpiness outweigh the backlog visibility and #1 market share." },
    growth:  { value:76, tag:'Strong', tagColor:'green', color:'#22c55e',
      desc:"Record $43B AI-server backlog, FY27 guidance of ~23% revenue / ~33% EPS growth, and a fast-expanding NVIDIA-powered product line." },
    overall: { value:58, tag:'Hold / Speculative Buy', tagColor:'blue', color:'#3b82f6',
      desc:"Revenue growth is re-accelerating faster than the stock's historical multiple would suggest, but much of the optimism is already priced in." }
  },

  kpis: [
    { label:'Price', value:'$409.50' },
    { label:'Market Cap', value:'$264.6B' },
    { label:'P/E (TTM)', value:'32.7x' },
    { label:'Fwd P/E', value:'22.2x' },
    { label:'PEG', value:'0.84' },
    { label:'Revenue (TTM)', value:'$134.0B' },
    { label:'EPS (TTM)', value:'$12.51' },
    { label:'AI Server Backlog', value:'$43B' }
  ],

  scoreBreakdown: { valuation:64, financial:42, qualitative:70, overall:58, qualitativeAvailable:true },

  groups: {
    valuation: [
      { label:'P/E Ratio (TTM)', status:'green', value:'32.7x', ideal:'Ideal: 20 – 40',
        note:"Inside range — market is paying up modestly for the AI-driven re-acceleration, not a bubble multiple yet." },
      { label:'Forward P/E', status:'green', value:'22.2x', ideal:'Ideal: 20 – 30',
        note:"Reasonable on next-twelve-months earnings as AI server volume scales." },
      { label:'PEG Ratio', status:'green', value:'0.84', ideal:'Ideal: 0.5 – 1.5',
        note:'Attractive — growth rate is outrunning the price, the classic "growth at a reasonable price" signal.' },
      { label:'P/B Ratio', status:'red', value:'N/A', ideal:'Ideal: 0.5 – 1.5',
        note:"Not meaningful — shareholders' equity is negative, a legacy of the leveraged 2013 buyout and years of aggressive buybacks." },
      { label:'P/S Ratio', status:'green', value:'1.97x', ideal:'Ideal: 1.0 – 5.0',
        note:"Cheap relative to pure-play AI infrastructure peers, reflecting Dell's lower-margin hardware mix." },
      { label:'EV/EBITDA', status:'amber', value:'20.3x', ideal:'Ideal: 10 – 20',
        note:"Just above the ceiling — priced for continued margin expansion that hasn't fully shown up yet." },
      { label:'P/FCF Ratio', status:'red', value:'28.0x', ideal:'Ideal: Below 10',
        note:"Well above target — free cash flow hasn't caught up to the AI revenue ramp; working capital is absorbing cash." }
    ],
    margins: [
      { label:'Gross Profit Margin', status:'amber', value:'19.2%', ideal:'Ideal: 20% – 50%',
        note:"Just under the floor — AI servers carry thinner gross margin than the software businesses this checklist was built for." },
      { label:'Operating Margin', status:'red', value:'8.4%', ideal:'Ideal: 10% – 30%',
        note:"Below floor — hardware integrator economics keep operating leverage thin versus software/IP-driven peers." },
      { label:'Net Profit Margin', status:'green', value:'6.3%', ideal:'Ideal: 5% – 20%',
        note:"Inside range, helped by scale and disciplined cost control." },
      { label:'EBITDA Margin', status:'red', value:'10.5%', ideal:'Ideal: 20%+',
        note:"Roughly half the target — structurally a lower-margin hardware assembler, not a software business." },
      { label:'FCF Margin', status:'red', value:'7.1%', ideal:'Ideal: 10% – 15%+',
        note:"Below floor — building inventory and working capital to support the AI server backlog is consuming cash right now." },
      { label:'Current Ratio', status:'amber', value:'0.95', ideal:'Context metric (no checklist range)',
        note:"Below 1.0 — short-term liabilities exceed short-term assets; typical for Dell's model but worth monitoring." }
    ],
    growth: [
      { label:'Revenue Growth (1-yr)', status:'amber', value:'19%', ideal:'Ideal: 20%+',
        note:"FY26 full-year growth was just shy of target — but Q4 alone grew 39% YoY as AI servers ramped, well above target." },
      { label:'Revenue CAGR (3-yr)', status:'amber', value:'~4% trail / 22% fwd', ideal:'Ideal: 20%+',
        note:"Trailing CAGR was suppressed by the FY23–24 PC slump; the forward-looking 3-yr estimate re-accelerates to ~22%." },
      { label:'Revenue CAGR (5-yr)', status:'red', value:'~4%', ideal:'Ideal: 20%+',
        note:"Legacy PC cyclicality dragged 5-yr growth well below target; the AI inflection is recent and not yet reflected historically." },
      { label:'EPS Growth', status:'green', value:'36% (GAAP)', ideal:'Ideal: 20%+',
        note:"Comfortably above target — non-GAAP EPS grew 27%; helped by buybacks plus AI server margin mix." },
      { label:'Return on Equity', status:'red', value:'N/A', ideal:'Ideal: 12% – 20%+',
        note:"Not meaningful due to negative book equity. ROIC (~13.7%) and ROCE (~27.5%) are healthier proxies and both are improving." },
      { label:'Return on Assets', status:'green', value:'7.0–8.7%', ideal:'Ideal: 5% – 10%+',
        note:"Inside range and has climbed every year for the past four fiscal years." }
    ]
  },

  deepDive: [
    { title: 'Business Model — How Dell Makes Money', html: `
      <p>Dell designs, builds, and sells computer hardware — and increasingly the data-center infrastructure that powers AI — directly to businesses, governments, and consumers. It runs two engines:</p>
      <ul>
        <li><strong>Client Solutions Group (CSG):</strong> laptops, desktops, monitors, and accessories, sold mostly to corporate IT departments. Slow-growing but steady and cash-generative.</li>
        <li><strong>Infrastructure Solutions Group (ISG):</strong> servers, storage, and networking gear for corporate data centers and AI clusters. This is now the fast-growing half of the business.</li>
      </ul>
      <p>In plain English: when a company needs 10,000 laptops for its employees, or racks of AI servers to train and run AI models, Dell is one of the few companies able to design, manufacture, finance, and deliver that equipment at huge scale — then service it for years. The profit engine is gradually shifting from PCs (slow, low-margin) toward AI-optimized servers (fast-growing, still lower-margin than software, but a much bigger opportunity).</p>
    `},
    { title: 'Moat &amp; Competition', html: `
      <p>Dell's moat is built on scale, supply-chain execution, and decades-deep enterprise relationships — not on a hard technological patent. It doesn't design the AI chips inside its servers; those come from NVIDIA. So the deepest technological edge in an AI server actually belongs to NVIDIA, not Dell. Dell's edge is being able to reliably deliver enormous, customized orders faster and at greater scale than smaller rivals, and being the trusted incumbent vendor that big enterprises and governments already have contracts and support relationships with.</p>
      <table class="comp-table">
        <tr><th>Competitor</th><th>Position</th><th>How it competes with Dell</th></tr>
        <tr><td>Super Micro Computer (SMCI)</td><td>#2 in servers (~9.5% share)</td><td>Faster, more nimble on GPU-dense AI server designs; works very closely with NVIDIA/AMD; growing the fastest in the highest-growth segment.</td></tr>
        <tr><td>Lenovo</td><td>Tied #3 (~4% share)</td><td>Posting the fastest revenue growth among large vendors; aggressive pricing and strong relationships in Asia-Pacific.</td></tr>
        <tr><td>Hewlett Packard Enterprise (HPE)</td><td>#5 (~3.1% share)</td><td>Has repositioned around edge computing and mission-critical systems rather than competing head-on in high-volume AI servers.</td></tr>
      </table>
      <p><strong>Bottom line:</strong> Dell is the #1 server vendor by revenue share and has a real execution advantage, but it's a scale/relationship moat, not a patent moat — Supermicro and Lenovo are building on the same underlying NVIDIA/AMD technology and can match Dell's designs.</p>
    `},
    { title: 'Catalysts — Next 12 Months', html: `
      <ul>
        <li><strong>Backlog conversion:</strong> working through the record ~$43B AI server backlog is the single biggest near-term catalyst — every quarter of conversion shows up directly in reported revenue.</li>
        <li><strong>New Blackwell-generation PowerEdge servers</strong> (including models becoming broadly available later in 2026) — a hardware refresh cycle that typically pulls forward enterprise upgrade spending.</li>
        <li><strong>Expansion of the "Dell AI Factory with NVIDIA" program</strong> — pre-validated AI infrastructure blueprints aimed at getting mainstream enterprises, not just hyperscalers, to buy AI servers.</li>
        <li><strong>FY2027 guidance</strong> calling for a meaningful step-up in both revenue and earnings growth versus FY2026 — each quarterly print this year is a checkpoint on whether that's tracking.</li>
      </ul>
    `},
    { title: 'Asymmetry Check', html: `
      <p>Dell isn't a classic asymmetric bet — it's a moderate one. The "floor" is reasonably solid: even if AI server demand cools, Dell still has a large, cash-generating legacy PC and enterprise-IT business that throws off steady, if unglamorous, cash flow, which limits how far the stock could realistically fall. The "ceiling" is genuinely large: if enterprises keep building AI infrastructure at the pace the backlog implies, earnings could grow faster than the stock has already moved.</p>
      <p>But the valuation isn't a giveaway — investors have already started pricing in a good chunk of the AI server story (note the EV/EBITDA and P/FCF metrics above sitting above their ideal ranges). So the upside is real, but it requires the AI buildout to keep accelerating roughly as guided; it's not a coiled spring trading at a forgotten, bombed-out price.</p>
    `},
    { title: 'Deals, Backlog &amp; Major Partnerships', html: `
      <ul>
        <li><strong>NVIDIA:</strong> deep, multi-year co-engineering relationship under the "Dell AI Factory with NVIDIA" banner; Dell is consistently among the first vendors to ship servers built around each new NVIDIA GPU generation, with over 4,000 customers now running production AI workloads on this stack.</li>
        <li><strong>Record backlog:</strong> ~$43B of AI-optimized server orders entering FY2027, after closing more than $64B in AI server orders and shipping more than $25B during FY2026 — effectively pre-sold future revenue.</li>
        <li><strong>Enterprise &amp; government standardization:</strong> large corporate and public-sector customers continuing to consolidate both routine IT refreshes and new AI cluster buildouts onto Dell.</li>
        <li><strong>Chip supply relationships:</strong> ongoing alignment with NVIDIA and AMD on component supply, which directly determines how fast backlog can convert into shipped, billable revenue.</li>
      </ul>
    `},
    { title: 'Bull vs. Bear Case', html: `
      <div class="bb-tabs">
        <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
        <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
      </div>
      <div class="bb-panel bull active">
        <p>Dell sits at the center of the biggest corporate infrastructure buildout in a generation — the rush to install AI computing power. Decades of enterprise relationships, manufacturing scale, and supply-chain muscle let it win and fulfill deals that smaller rivals simply can't deliver at the same size. The legacy PC business, while slow-growing, throws off steady cash flow that funds the AI pivot and cushions the stock if AI spending wobbles. If enterprises keep building AI infrastructure at the current pace, the order backlog converts into years of visible, compounding revenue growth.</p>
      </div>
      <div class="bb-panel bear">
        <p>Dell is fundamentally a hardware assembler and reseller, not a technology innovator — the real intellectual property inside its AI servers belongs to NVIDIA, which caps how much pricing power and differentiation Dell can ever command. Faster, more nimble competitors are already taking share in the highest-growth part of the AI server market. The legacy PC business is structurally slow and cyclical, acting as a drag rather than a complement to the growth story. And because Dell has historically returned so much cash to shareholders through buybacks, it carries more financial leverage than a typical industrial company, leaving less room for error if AI spending slows or margins compress.</p>
      </div>
    `}
  ],

  finalAnalysis: {
    verdict: 'Verdict: Moderate Buy / High-Conviction Hold',
    verdictColor: 'blue',
    paragraph: "Dell is mid-transition from a slow-growing PC company into a key supplier of AI data-center infrastructure, and the numbers reflect a business caught between those two identities. Profitability metrics — gross, operating, and EBITDA margins, plus free cash flow margin — mostly sit below the checklist's \"software-company\" ideal ranges, because Dell is fundamentally a hardware integrator, not an IP owner. But growth and valuation tell a more constructive story: PEG (0.84), forward P/E (22x), and net margin are all inside ideal range, EPS growth is comfortably above target, and a record $43B AI server backlog gives unusually high visibility into the next year of revenue. Revenue growth vs. stock price suggests the market has priced in much, but not all, of the AI server acceleration — the stock has already re-rated sharply (+253% over the past year), so the easy money on re-rating alone has likely been made; further upside increasingly depends on Dell actually converting backlog into margin-accretive earnings growth, against faster-moving competitors like Supermicro and Lenovo nipping at its server market share.",
    columns: [
      { title:'Why the Risk Score is 64/100', items:[
        "Negative shareholders' equity from leveraged buyout history",
        "Thin hardware margins vs. checklist targets",
        "Intense, fast-moving AI-server competition",
        "Lumpy, non-linear order timing"
      ]},
      { title:'Why Growth Potential is 76/100', items:[
        "Record $43B AI server backlog entering FY27",
        "FY27 guide: ~23% revenue / ~33% EPS growth",
        "4,000+ customers live on Dell AI Factory",
        "New Blackwell-class server line launching 2026"
      ]},
      { title:'Why the Overall Score is 58/100', items:[
        "Valuation fit: reasonable but not cheap (64/100)",
        "Financial health/growth: hardware-margin drag (42/100)",
        "Qualitative moat/catalysts: genuinely strong (70/100)",
        "Net: solid story, but a lot is already priced in"
      ]}
    ]
  }
};

// ---- HIMS: hand-researched example report (static, no API call) ----
const HIMS_REPORT = {
  ticker: 'HIMS',
  name: 'Hims & Hers Health, Inc.',
  live: false,
  headerStatusHTML: 'Tiefenanalyse: Hims &amp; Hers Health, Inc. (NYSE: HIMS) · Mkt Cap $7.57B · Daten Stand Ende Juni 2026 (stockanalysis.com, GuruFocus, SEC-Filings, Unternehmensmitteilungen)',
  price: '$32.71',
  priceChange: '▼ -38.8% Mkt Cap vom Hoch, 52-Wo. $13.74–$70.43 nach Novo-Nordisk-Eklat',

  gauges: {
    risk:    { value:82, tag:'High', tagColor:'red', color:'#ef4444',
      desc:"A Novo Nordisk branded-GLP-1 deal collapsed after just eight weeks amid a compounding-law dispute, FDA warning letters target Hims's compounded-drug marketing, profitability swung from net income to a $92M quarterly net loss, and richly priced multiples leave little room for error." },
    growth:  { value:58, tag:'Moderate', tagColor:'amber', color:'#f59e0b',
      desc:"FY26 guidance still calls for 19–28% revenue growth and international revenue is scaling fast off the Zava acquisition, but core growth decelerated sharply (Q1 2026 revenue +4% YoY vs. +33% trailing) as the GLP-1 compounding pivot bites." },
    overall: { value:28, tag:'Sell / High-Risk Speculative', tagColor:'red', color:'#ef4444',
      desc:"A structurally interesting subscription/telehealth platform trading at richly elevated multiples on collapsing near-term profitability — the checklist suggests the market hasn't fully repriced the stock for the regulatory and partner risk that just materialized." }
  },

  kpis: [
    { label:'Price', value:'$32.71' },
    { label:'Market Cap', value:'$7.57B' },
    { label:'P/E (TTM)', value:'N/A' },
    { label:'Fwd P/E', value:'~80x (divergent)' },
    { label:'PEG', value:'N/A' },
    { label:'Revenue (TTM)', value:'$2.37B' },
    { label:'EPS (TTM)', value:'-$0.06' },
    { label:'Subscribers', value:'~2.6M (+9% YoY)' }
  ],

  scoreBreakdown: { valuation:14, financial:33, qualitative:40, overall:28, qualitativeAvailable:true },

  groups: {
    valuation: [
      { label:'P/E Ratio (TTM)', status:'red', value:'N/A', ideal:'Ideal: 20 – 40',
        note:"Not meaningful — trailing twelve-month net income is negative after the $92.1M Q1 2026 loss; the FY2025 P/E (on the now-stale profitable year) was already in the high-50s." },
      { label:'Forward P/E', status:'red', value:'~42x–304x', ideal:'Ideal: 20 – 30',
        note:"Estimates are unusually unstable post-Novo-fallout — GuruFocus quotes ~42x, stockanalysis.com ~304x, depending on which analyst EPS revisions are baked in. Whichever number you trust, it's multiples above the ideal band." },
      { label:'PEG Ratio', status:'red', value:'N/A (negative)', ideal:'Ideal: 0.5 – 1.5',
        note:"Negative because trailing EPS is now declining/negative — not a usable signal until earnings stabilize one way or the other." },
      { label:'P/B Ratio', status:'red', value:'16.9x', ideal:'Ideal: 0.5 – 1.5',
        note:"More than 10x the ceiling — the market is pricing Hims far above book value, typical of a story stock, not a value name." },
      { label:'P/S Ratio', status:'green', value:'3.19x', ideal:'Ideal: 1.0 – 5.0',
        note:"Comfortably inside range — the sales multiple alone looks reasonable for a 30%+ trailing revenue grower, even if every profitability multiple above it is stretched." },
      { label:'EV/EBITDA', status:'red', value:'95.3x', ideal:'Ideal: 10 – 20',
        note:"Nearly 5x the ceiling — EBITDA has compressed sharply while absorbing the cost of pivoting from compounded to branded GLP-1s, so the multiple on a shrunken earnings base looks extreme." },
      { label:'P/FCF Ratio', status:'red', value:'95.0x', ideal:'Ideal: Below 10',
        note:"Free cash flow margin has fallen to ~3% as gross margin compresses and marketing spend stays high; the stock is priced for a FCF recovery that hasn't shown up yet." }
    ],
    margins: [
      { label:'Gross Profit Margin', status:'red', value:'72.9%', ideal:'Ideal: 20% – 50%',
        note:"Sits well above the ceiling — but this checklist's range was calibrated for hardware/industrial businesses; a ~73% gross margin is actually a genuine strength for an asset-light D2C health subscription model. Down from 77% a year ago as branded-drug costs replace cheaper compounded ones." },
      { label:'Operating Margin', status:'red', value:'0.6%', ideal:'Ideal: 10% – 30%',
        note:"Barely above breakeven — operating leverage evaporated as the branded-drug shift and continued heavy marketing spend eat into the gross-margin cushion." },
      { label:'Net Profit Margin', status:'red', value:'-0.6%', ideal:'Ideal: 5% – 20%',
        note:"Negative on a trailing basis after the $92.1M Q1 2026 net loss, versus $49.5M of net income in the same quarter a year earlier — a sharp reversal." },
      { label:'EBITDA Margin', status:'red', value:'3.5%', ideal:'Ideal: 20%+',
        note:"Well under a fifth of target; Q1 adjusted EBITDA fell to $44.3M from $91.1M a year earlier as the compounding-to-branded transition compresses margin." },
      { label:'FCF Margin', status:'red', value:'3.4%', ideal:'Ideal: 10% – 15%+',
        note:"Free cash flow generation has thinned out alongside EBITDA — still positive, but nowhere near the checklist's target band." },
      { label:'Quick Ratio (Liquidity)', status:'green', value:'~1.3x', ideal:'Context metric (no checklist range)',
        note:"$750.9M of cash against modest current liabilities gives Hims real balance-sheet flexibility to absorb the GLP-1 transition — unlike Dell's leveraged, negative-equity structure, this isn't a company near a liquidity problem." }
    ],
    growth: [
      { label:'Revenue Growth (1-yr)', status:'green', value:'32.8%', ideal:'Ideal: 20%+',
        note:"Trailing twelve months still comfortably beats target, but the most recent quarter alone grew just 4% YoY — the Novo Nordisk dispute and compounding crackdown visibly hit growth in real time, so the trailing number is flattering versus the current run-rate." },
      { label:'Revenue CAGR (3-yr)', status:'green', value:'~70% trail / 31.6% fwd est.', ideal:'Ideal: 20%+',
        note:"Trailing 3-yr CAGR is inflated by the company's small early base (2022→2025 revenue roughly 5x); the ~32% consensus 3-yr forward estimate is the more useful read and still clears the target comfortably." },
      { label:'Revenue CAGR (5-yr)', status:'green', value:'~74%', ideal:'Ideal: 20%+',
        note:"Same base-effect caveat as the 3-yr figure — revenue has grown roughly 16x since 2020, though almost none of that historical rate is repeatable from today's $2.4B base." },
      { label:'EPS Growth', status:'red', value:'N/A (swung to a loss)', ideal:'Ideal: 20%+',
        note:"FY2025 was profitable ($128.4M net income); Q1 2026 alone posted a $92.1M net loss. A swing of that size makes any EPS-growth percentage meaningless until the company shows a clean, stabilized quarter." },
      { label:'Return on Equity', status:'red', value:'-2.7%', ideal:'Ideal: 12% – 20%+',
        note:"Negative on a trailing basis, dragged down by the Q1 2026 loss — well below target." },
      { label:'Return on Assets', status:'red', value:'0.6%', ideal:'Ideal: 5% – 10%+',
        note:"A fraction of target; capital is not yet being deployed at attractive returns while the company absorbs the branded-drug cost step-up." }
    ]
  },

  deepDive: [
    { title: 'Business Model — How Hims &amp; Hers Makes Money', html: `
      <p>Hims &amp; Hers runs a direct-to-consumer telehealth and pharmacy platform: customers fill out an online intake form, get matched with a licensed clinician for a synchronous or asynchronous visit, and — if appropriate — receive a prescription filled either by Hims's own affiliated pharmacies/compounding facilities or by a third-party pharmacy, then shipped on a recurring subscription.</p>
      <ul>
        <li><strong>Weight loss (GLP-1s):</strong> now roughly a third of revenue and the fastest-growing category, built initially on lower-cost compounded semaglutide/tirzepatide and now pivoting toward branded Wegovy/Ozempic-type products.</li>
        <li><strong>Sexual health, hair loss &amp; dermatology:</strong> the original, still-profitable core business — generic and branded prescriptions plus OTC skincare/wellness products.</li>
        <li><strong>Mental health &amp; primary/preventive care:</strong> smaller, newer categories used to cross-sell the existing subscriber base.</li>
      </ul>
      <p>In plain English: Hims is trying to be the "Amazon Prime of personal healthcare" — one subscription relationship, one app, one recurring shipment, across whatever health category a customer needs next. The GLP-1 weight-loss boom supercharged growth and the stock, but it also pulled the company into the middle of a regulatory and legal fight with the branded-drug manufacturers themselves.</p>
    `},
    { title: 'Moat &amp; Competition', html: `
      <p>Hims's moat is brand recognition and direct-to-consumer marketing reach, a large existing subscriber base (~2.6M) it can cross-sell into new categories, and an in-house pharmacy/compounding network that lets it control fulfillment end-to-end. It does not own any drug IP — the active ingredients in its highest-growth category (GLP-1s) are patented by Novo Nordisk and Eli Lilly, which is precisely the tension that blew up in 2026.</p>
      <table class="comp-table">
        <tr><th>Competitor</th><th>Position</th><th>How it competes with Hims</th></tr>
        <tr><td>Ro</td><td>Privately held telehealth peer</td><td>Landed branded-GLP-1 distribution deals with both Novo Nordisk and Eli Lilly after Hims's Novo partnership collapsed — now seen as the more "manufacturer-trusted" channel.</td></tr>
        <tr><td>LifeMD (LFMD)</td><td>Smaller public telehealth peer</td><td>Also picked up Novo and Lilly branded-GLP-1 distribution; smaller scale but similarly positioned as a compliant, branded-only alternative.</td></tr>
        <tr><td>Teladoc Health (TDOC)</td><td>Larger, diversified telehealth incumbent</td><td>Signed a branded-GLP-1 deal with Eli Lilly; broader enterprise/insurance-channel business gives it a different growth profile than Hims's consumer-pay model.</td></tr>
        <tr><td>Novo Nordisk (NovoCare) / Eli Lilly (LillyDirect)</td><td>The drug manufacturers themselves</td><td>Both now sell branded GLP-1s directly to consumers, partly to route around telehealth middlemen and compounding pharmacies entirely — the single biggest long-term competitive threat to Hims's economics.</td></tr>
      </table>
      <p><strong>Bottom line:</strong> Hims built a genuinely large, sticky subscriber platform, but its highest-growth product line runs on drugs it doesn't own the IP for, and in 2026 the manufacturers showed they're willing and able to cut telehealth platforms out or dictate terms.</p>
    `},
    { title: 'Catalysts — Next 12 Months', html: `
      <ul>
        <li><strong>Resolving (or not) the Novo Nordisk / Eli Lilly relationship:</strong> the single biggest swing factor — Novo terminated its branded Wegovy/Ozempic deal roughly eight weeks after signing it in March 2026, alleging continued compounded-drug sales; how Hims repositions its GLP-1 business will largely determine whether growth re-accelerates or keeps decelerating.</li>
        <li><strong>FDA compounding enforcement:</strong> the FDA issued warning letters to dozens of telehealth platforms, including Hims, over marketing of compounded GLP-1 drugs in early 2026 — further enforcement or litigation is a live overhang.</li>
        <li><strong>Eucalyptus acquisition:</strong> a proposed deal expected to close around mid-2026, adding an Australia-based telehealth platform and accelerating international diversification away from the U.S. GLP-1 controversy.</li>
        <li><strong>International scaling via Zava:</strong> international revenue grew roughly 10x year-over-year in Q1 2026 off the UK-based Zava acquisition, which also opened Germany, France, Ireland and Spain.</li>
        <li><strong>FY2026 guidance execution:</strong> management raised full-year revenue guidance to $2.8B–$3.0B (19–28% growth) and adjusted EBITDA to $275M–$350M; each remaining quarterly print is a checkpoint on whether the post-Novo reset is stabilizing.</li>
      </ul>
    `},
    { title: 'Asymmetry Check', html: `
      <p>Unlike Dell, Hims doesn't have an obvious cash-generative "floor" business propping up the story — the core sexual-health/hair-loss/dermatology franchise is profitable, but weight loss has become roughly a third of revenue and is exactly the part now under regulatory and manufacturer pressure. If the GLP-1 business keeps decelerating the way it did in Q1 2026 (revenue +4% YoY versus +33% trailing), there's real downside left even after the stock has already fallen ~39% from its highs.</p>
      <p>The ceiling is still large on paper: a ~2.6M-subscriber, multi-category D2C health platform with genuine international expansion optionality (Zava, the pending Eucalyptus deal) could be a much bigger business if it successfully transitions to branded-drug economics. But the valuation hasn't really priced in the downside case yet — P/B, EV/EBITDA and P/FCF are all still multiples above this checklist's ideal range despite the crash, which is the classic setup GuruFocus flags as a possible "value trap" rather than a clean asymmetric bet.</p>
    `},
    { title: 'Deals, Backlog &amp; Major Partnerships', html: `
      <ul>
        <li><strong>Novo Nordisk:</strong> announced a branded-GLP-1 distribution deal (Wegovy, Ozempic, oral and injectable) on March 9, 2026 — terminated by Novo roughly eight weeks later, alleging Hims kept marketing compounded semaglutide in violation of the deal's terms; Novo separately sued Hims over compounded obesity drugs in February 2026.</li>
        <li><strong>Eli Lilly:</strong> ongoing friction rather than a partnership — Lilly has publicly flagged quality and safety concerns with compounded tirzepatide sold by telehealth platforms including Hims, and the FDA's February/March 2026 warning letters named Hims among 55 platforms targeted.</li>
        <li><strong>Zava (closed):</strong> acquisition used to enter the UK market and expand into Germany, France, Ireland and Spain; international revenue jumped roughly 10x year-over-year in Q1 2026 off this base.</li>
        <li><strong>Eucalyptus (pending):</strong> proposed acquisition of the Australia-based telehealth company, expected to close around mid-2026, subject to regulatory approval.</li>
      </ul>
    `},
    { title: 'Bull vs. Bear Case', html: `
      <div class="bb-tabs">
        <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
        <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
      </div>
      <div class="bb-panel bull active">
        <p>Hims has built one of the largest direct-to-consumer health subscription bases in the country (~2.6M subscribers) with genuine cross-sell potential across weight loss, sexual health, dermatology and mental health. International expansion through Zava and the pending Eucalyptus deal diversifies the business away from the U.S. GLP-1 controversy, and management's own FY2026 guidance still implies 19–28% revenue growth even after the Novo Nordisk fallout. If Hims successfully transitions its weight-loss line to compliant, branded-drug economics — or simply outlasts the regulatory noise — the stock is already down ~39% from its highs and a re-rating back toward its old multiple would be a large move.</p>
      </div>
      <div class="bb-panel bear">
        <p>Hims doesn't own the intellectual property behind its fastest-growing product line, and 2026 proved the drug manufacturers are both willing and able to cut the company off or dictate unfavorable terms — Novo Nordisk terminated its branded deal after just eight weeks and is now suing Hims over compounded obesity drugs. FDA warning letters targeting compounded GLP-1 marketing add real legal and regulatory tail risk. Underlying growth has already decelerated sharply (Q1 2026 revenue +4% YoY versus +33% trailing), gross margin is compressing as cheaper compounded drugs are replaced by lower-margin branded ones, and the company swung from a $49.5M net profit to a $92.1M net loss in a single year-over-year quarter — all while the stock still trades at richly elevated P/B, EV/EBITDA and P/FCF multiples that haven't fully priced in the new risk.</p>
      </div>
    `}
  ],

  finalAnalysis: {
    verdict: 'Verdict: Sell / High-Risk Speculative',
    verdictColor: 'red',
    paragraph: "Hims & Hers built a genuinely large and sticky direct-to-consumer health subscription business, but 2026 exposed the central flaw in its highest-growth segment: it doesn't own the drugs. A branded-GLP-1 distribution deal with Novo Nordisk collapsed after only eight weeks amid a compounding-law dispute that Novo escalated into a lawsuit, FDA warning letters targeted Hims's compounded-drug marketing alongside dozens of other platforms, and the company swung from $49.5M of net income to a $92.1M net loss in the same quarter year-over-year as gross margin compressed from 77% to 73% TTM (65% in Q1 alone). Underlying growth has already decelerated sharply — Q1 2026 revenue grew just 4% year-over-year versus a flattering 33% trailing figure — even as international expansion (Zava, the pending Eucalyptus deal) provides a genuine, if early, offset. The checklist's profitability and valuation metrics are almost uniformly red: P/B (16.9x), EV/EBITDA (95x) and P/FCF (95x) are all multiples above their ideal ranges despite the stock already falling roughly 39% from its highs, consistent with GuruFocus's own \"possible value trap\" characterization. P/S (3.2x) is the one valuation metric that still looks reasonable, and FY26 guidance of 19–28% revenue growth keeps the long-term subscriber-platform story alive — but until Hims demonstrates a stabilized, compliant GLP-1 business model and a clean quarter of margin recovery, the regulatory and partner risk outweighs the optionality.",
    columns: [
      { title:'Why the Risk Score is 82/100', items:[
        "Novo Nordisk branded-GLP-1 deal terminated after 8 weeks, now in litigation",
        "FDA warning letters targeting compounded-drug marketing",
        "Swung from $49.5M net income to $92.1M net loss YoY (Q1 2026)",
        "Beta 2.40 — among the most volatile large-cap healthcare names"
      ]},
      { title:'Why Growth Potential is 58/100', items:[
        "FY26 guidance still implies 19–28% revenue growth",
        "International revenue ~10x YoY in Q1 2026 (Zava base, pending Eucalyptus deal)",
        "But core revenue growth decelerated to ~4% YoY in Q1 2026",
        "Subscribers +9% YoY to ~2.6M — cross-sell base still expanding"
      ]},
      { title:'Why the Overall Score is 28/100', items:[
        "Valuation fit: nearly every multiple far above ideal range (14/100)",
        "Financial health/growth: margins and returns crushed by the Q1 loss (33/100)",
        "Qualitative moat/catalysts: real platform value, offset by collapsed pharma partnership (40/100)",
        "Net: rich valuation hasn't caught up with the new regulatory/partner risk"
      ]}
    ]
  }
};

// ---- MSTR: hand-researched example report (static, no API call) ----
const MSTR_REPORT = {
  ticker: 'MSTR',
  name: 'Strategy Inc. (formerly MicroStrategy Incorporated)',
  live: false,
  headerStatusHTML: 'Tiefenanalyse: Strategy Inc. (Nasdaq: MSTR) · Mkt Cap $28.94B · Daten Stand Ende Juni 2026 (stockanalysis.com, GuruFocus, SEC-Filings, CoinDesk, strategy.com)',
  price: '$82.31',
  priceChange: '▼ -82% vom 52-Wo.-Hoch ($457.22) — mNAV erstmals unter 1,0x',

  gauges: {
    risk:    { value:90, tag:'Very High', tagColor:'red', color:'#ef4444',
      desc:"Beta of 3.47, an mNAV that fell below 1.0x for the first time (breaking the accretive-issuance flywheel), a ~$14B unrealized loss on the bitcoin position, and roughly $1.1–1.5B/year in fixed preferred-dividend obligations against a tiny revenue base make this one of the riskiest large-cap equities in the market." },
    growth:  { value:45, tag:'Mixed / Speculative', tagColor:'amber', color:'#f59e0b',
      desc:"Legacy software revenue growth is weak (single digits), but the real metric — bitcoin-per-share ('BTC Yield') — was still +13.3% YTD in 2026 even through the crash, though +39% YoY share dilution eats into that gain for existing holders." },
    overall: { value:18, tag:'Sell / Extreme-Risk Speculative', tagColor:'red', color:'#ef4444',
      desc:"A leveraged, undiversified bet on bitcoin's price wrapped in a debt-and-preferred capital structure, currently underwater on a mark-to-market basis with its core issuance flywheel broken — not a checklist-friendly business by any measure." }
  },

  kpis: [
    { label:'Price', value:'$82.31' },
    { label:'Market Cap', value:'$28.94B' },
    { label:'P/E (TTM)', value:'N/A' },
    { label:'P/B Ratio', value:'0.78x' },
    { label:'P/S Ratio', value:'59.0x' },
    { label:'Revenue (TTM)', value:'$490.5M' },
    { label:'Bitcoin Holdings', value:'847,363 BTC' },
    { label:'BTC Value (Mkt)', value:'~$50.0B' }
  ],

  scoreBreakdown: { valuation:14, financial:8, qualitative:35, overall:18, qualitativeAvailable:true },

  groups: {
    valuation: [
      { label:'P/E Ratio (TTM)', status:'red', value:'N/A', ideal:'Ideal: 20 – 40',
        note:"Not meaningful — trailing net loss is $12.77B, almost entirely a non-cash mark-to-market write-down of the bitcoin position, not an operating loss." },
      { label:'Forward P/E', status:'red', value:'1.29x', ideal:'Ideal: 20 – 30',
        note:"Suspiciously low rather than cheap — it implicitly assumes a huge accounting profit next year from bitcoin's fair value swinging back up under mark-to-market rules, not real operating earnings growth." },
      { label:'PEG Ratio', status:'red', value:'N/A', ideal:'Ideal: 0.5 – 1.5',
        note:"Not usable — both the 'E' and its growth rate are dominated by non-cash bitcoin fair-value swings rather than a real earnings trend." },
      { label:'P/B Ratio', status:'green', value:'0.78x', ideal:'Ideal: 0.5 – 1.5',
        note:"Mechanically inside range, but read this one carefully: it means the stock trades below its own book equity — which itself is largely bitcoin marked at fair value — the same dynamic behind the 'market cap below bitcoin holdings' headlines, not a classic value-stock signal." },
      { label:'P/S Ratio', status:'red', value:'59.0x', ideal:'Ideal: 1.0 – 5.0',
        note:"Wildly above range, but also beside the point — the market isn't valuing Strategy on its ~$490M of software revenue, it's valuing it on ~$50B of bitcoin holdings." },
      { label:'EV/EBITDA', status:'red', value:'N/A', ideal:'Ideal: 10 – 20',
        note:"Not meaningful — EBITDA is swamped by non-cash bitcoin fair-value changes that have nothing to do with operating cash generation." },
      { label:'P/FCF Ratio', status:'red', value:'N/A', ideal:'Ideal: Below 10',
        note:"Not meaningful for the same reason — free cash flow from the small software business is dwarfed by bitcoin-related accounting swings." }
    ],
    margins: [
      { label:'Gross Profit Margin', status:'red', value:'68.1%', ideal:'Ideal: 20% – 50%',
        note:"Above the ceiling — but this checklist's range was calibrated for hardware/industrial businesses; a ~68% gross margin is actually healthy for the legacy enterprise-software segment, which is profitable on its own and just isn't what investors are pricing into this stock anymore." },
      { label:'Operating Margin', status:'red', value:'-2,853%', ideal:'Ideal: 10% – 30%',
        note:"This isn't a core-business problem — it's a ~$14.5B non-cash bitcoin fair-value markdown running through operating income under ASU 2023-08's mark-to-market rule, on a revenue base of only ~$124M for the quarter." },
      { label:'Net Profit Margin', status:'red', value:'N/A (-$12.77B net loss)', ideal:'Ideal: 5% – 20%',
        note:"Trailing net loss of $12.77B against $490.5M of revenue — again almost entirely the bitcoin mark-to-market swing, not the software business's economics." },
      { label:'EBITDA Margin', status:'red', value:'N/A', ideal:'Ideal: 20%+',
        note:"Not meaningful for the same reason as EV/EBITDA above — bitcoin fair-value swings dominate the income statement." },
      { label:'FCF Margin', status:'red', value:'N/A', ideal:'Ideal: 10% – 15%+',
        note:"Not separately disclosed at the consolidated level in a way that's meaningful — the legacy software business is roughly cash-flow neutral to modestly positive, but it's immaterial next to the balance-sheet-level bitcoin activity." },
      { label:'Bitcoin NAV Coverage of Debt + Preferred', status:'green', value:'~3.2x', ideal:'Context metric (no checklist range)',
        note:"~$50.0B of bitcoin (847,363 BTC at ~$59,000) still covers the ~$8.26B of convertible debt plus the ~$7.5B preferred-stock notional several times over — the reason a near-term forced liquidation looks unlikely despite the equity collapse. It says nothing about whether the stock itself is cheap." }
    ],
    growth: [
      { label:'Revenue Growth (1-yr)', status:'red', value:'6.8%', ideal:'Ideal: 20%+',
        note:"The legacy BI/analytics software business is a low-single-to-mid-single-digit grower — irrelevant to the real investment thesis, which is entirely about bitcoin accumulation, not software growth." },
      { label:'Revenue CAGR (3-yr)', status:'red', value:'3.4% (fwd est.)', ideal:'Ideal: 20%+',
        note:"Consensus forward estimate confirms the software segment is essentially a flat, mature business — capital allocation has moved almost entirely to bitcoin instead of growing this line." },
      { label:'Revenue CAGR (5-yr)', status:'red', value:'Roughly flat (low single digits)', ideal:'Ideal: 20%+',
        note:"The analytics software business was already mature and slow-growing before the 2020 bitcoin pivot, and that hasn't changed." },
      { label:'EPS Growth', status:'red', value:'N/A (loss-to-loss)', ideal:'Ideal: 20%+',
        note:"Both the current and prior-year periods are losses dominated by bitcoin fair-value swings — a growth percentage on this base isn't a usable signal." },
      { label:'Return on Equity', status:'red', value:'-30.8%', ideal:'Ideal: 12% – 20%+',
        note:"Deeply negative, dragged down by the trailing $12.77B net loss — well below target." },
      { label:'Return on Assets', status:'red', value:'-17.8%', ideal:'Ideal: 5% – 10%+',
        note:"Also deeply negative for the same reason — capital (mostly bitcoin) is not currently being 'returned' in any accounting sense, even though the underlying asset's long-run thesis is unrelated to this ratio." }
    ]
  },

  deepDive: [
    { title: 'Business Model — How Strategy Makes Money', html: `
      <p>Strategy (formerly MicroStrategy) runs two very different businesses bolted together:</p>
      <ul>
        <li><strong>Legacy enterprise analytics software:</strong> roughly $490M of trailing annual revenue from business-intelligence and AI-analytics software licenses, subscriptions and services — slow-growing but still meaningfully gross-margin-positive (~68%).</li>
        <li><strong>Bitcoin treasury operations:</strong> the company has used a mix of equity issuance (common stock plus several series of preferred stock) and convertible debt to buy and hold bitcoin since August 2020. It now holds 847,363 BTC — more than any other public company — acquired at an average cost of roughly $75,600 per coin (~$64.1B total).</li>
      </ul>
      <p>In plain English: the software business is almost a footnote now. Strategy's real "product" for investors is leveraged, liquid, public-market exposure to bitcoin, wrapped in a corporate structure that can issue stock and debt to buy more of it. Under U.S. GAAP's ASU 2023-08 rule (effective for Strategy from FY2025), bitcoin is marked to fair value every quarter through the income statement — which is why a falling bitcoin price translates directly into headline-grabbing multi-billion-dollar "net losses" even though no bitcoin was actually sold.</p>
    `},
    { title: 'Moat &amp; Competition', html: `
      <p>Strategy's moat isn't a product moat — it's a capital-markets moat: being first and largest gave it the scale, credit-market relationships, and Michael Saylor's outsized public profile to keep raising capital (low/zero-coupon converts, four preferred stock series) and pouring it into bitcoin faster than almost anyone else. Its self-reported "BTC Yield" metric — bitcoin-per-fully-diluted-share growth — ran +13.3% year-to-date in 2026, meaning the bitcoin backing each share kept growing even as the stock price collapsed, though +39% year-over-year share issuance works against existing holders even when BTC Yield is positive.</p>
      <table class="comp-table">
        <tr><th>Competitor / Alternative</th><th>Position</th><th>How it competes with Strategy</th></tr>
        <tr><td>Spot Bitcoin ETFs (BlackRock IBIT, Fidelity FBTC, etc.)</td><td>Direct, unleveraged BTC exposure</td><td>Offer the same underlying asset with no corporate leverage, no dilution risk, no preferred-dividend overhang, and far lower costs — the biggest reason MSTR's premium to its own bitcoin (mNAV) has compressed from 2x+ in 2024 toward, and recently below, 1.0x.</td></tr>
        <tr><td>Other public "bitcoin treasury" companies (e.g., smaller copycats, Metaplanet in Japan)</td><td>Emerging imitators</td><td>Have copied the playbook on a smaller scale, fragmenting investor attention and capital that used to flow almost exclusively to MSTR as "the" bitcoin proxy stock.</td></tr>
        <tr><td>Legacy BI software peers (Microsoft Power BI, Salesforce/Tableau, Qlik)</td><td>Core software competitors</td><td>Compete for the shrinking slice of investor and customer attention still paid to Strategy's original analytics business, which is no longer the focus of the company's own capital allocation.</td></tr>
      </table>
      <p><strong>Bottom line:</strong> Strategy has no defensible product moat in either business — bitcoin itself has no moat, and spot ETFs replicate the core exposure more cheaply and without leverage; the legacy software business is a shrinking sideline. The only edge left is scale and the market's continued willingness to value MSTR as a leveraged bitcoin call option, which is exactly the thing now being tested.</p>
    `},
    { title: 'Catalysts — Next 12 Months', html: `
      <ul>
        <li><strong>Whether mNAV stays below 1.0x:</strong> the single biggest swing factor — for years Strategy could issue shares above its bitcoin's per-share value and use the proceeds to buy more bitcoin (accretive to existing holders); with mNAV now hovering at/below 1.0x, that flywheel breaks, and equity issuance becomes dilutive instead of accretive.</li>
        <li><strong>Preferred dividend coverage:</strong> the STRK (8%), STRF (10%), STRD (10%) and STRC (variable, currently 11.5%) preferred stack carries roughly $1.1–1.5B/year in fixed cash dividend obligations; the company's ~$2.2–2.3B cash buffer and any further capital raises are the things to watch for signs of strain.</li>
        <li><strong>Bitcoin price itself:</strong> with average cost basis around $75,600/BTC and bitcoin trading near $59,000, the position is sitting on a large unrealized loss (~$14B) for the first time in years — a recovery above cost basis would flip the narrative quickly, while a further drop intensifies pressure on the preferred stack and credit perception.</li>
        <li><strong>Convertible note refinancing:</strong> roughly $8.2B of convertible notes mature in tranches from 2027 through 2030–31; none are due imminently, but how Strategy handles the earliest maturity ($1.01B, 0% coupon, due 2027) as the deadline approaches will be watched closely.</li>
        <li><strong>Index inclusion/exclusion risk:</strong> Strategy's status in major indices has been a recurring debate given its de facto role as an investment vehicle rather than a traditional operating company; any index action would move forced flows in or out of the stock.</li>
      </ul>
    `},
    { title: 'Asymmetry Check', html: `
      <p>This is about as far from Dell's moderate, cash-flow-cushioned asymmetry as it gets. There is effectively no operating-business "floor" — the legacy software unit generates a few hundred million dollars of revenue, nowhere near enough to matter against a balance sheet built around $64B of bitcoin cost basis and roughly $15.8B of combined debt-and-preferred obligations. The floor here is entirely the value of the bitcoin itself (currently ~$50.0B, still roughly 3.2x the combined debt-and-preferred stack — the real reason a near-term forced liquidation looks unlikely despite the stock's collapse) net of how much further it could fall before covenants, preferred dividends, or investor confidence become a real problem.</p>
      <p>The ceiling is genuinely unlimited in theory — Strategy is a leveraged call option on bitcoin's price, and a return to bitcoin's prior highs would mechanically restore much of the lost market value, especially if it pulls mNAV back above 1.0x and reopens the accretive-issuance flywheel. But "leveraged call option" cuts both ways: the same mechanics behind years of outperformance produced an 82% peak-to-trough collapse this time, and the position is now underwater on a mark-to-market basis for the first time in years. This is a genuine high-asymmetry bet, but on bitcoin's price path, not on Strategy's business execution.</p>
    `},
    { title: 'Deals, Backlog &amp; Major Partnerships', html: `
      <ul>
        <li><strong>No customer "backlog" in the traditional sense</strong> — Strategy's relevant deal flow is entirely capital-markets activity: at-the-market common stock sales, and the STRK, STRF, STRD and STRC preferred stock programs, each used to raise cash earmarked for further bitcoin purchases.</li>
        <li><strong>Convertible note program:</strong> roughly $8.2B outstanding across several tranches (largely 0%–2.25% coupon), maturing between 2027 and 2030–31 — effectively a multi-year, mostly-free financing facility for the bitcoin position as long as credit markets stay open to Strategy.</li>
        <li><strong>Bitcoin custody:</strong> holdings are kept in cold storage via institutional custodians; the company has no commercial partnership comparable to Dell-NVIDIA or Hims-Novo Nordisk — its only real "partner" is the bitcoin network itself.</li>
        <li><strong>1 million BTC target:</strong> Michael Saylor has publicly signaled an ambition to eventually hold around 1,000,000 bitcoin (the company already passed 847,000 in June 2026), implying continued reliance on capital markets to keep buying.</li>
      </ul>
    `},
    { title: 'Bull vs. Bear Case', html: `
      <div class="bb-tabs">
        <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
        <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
      </div>
      <div class="bb-panel bull active">
        <p>Strategy is the largest, most liquid, most capital-markets-savvy public proxy for bitcoin, with a multi-instrument financing structure (converts plus four preferred series) most copycats can't replicate. Its self-reported BTC Yield was still +13.3% year-to-date in 2026 even through the crash, meaning the per-share bitcoin backing kept growing. Bitcoin's average cost basis (~$75,600/BTC) versus today's price means a new buyer effectively gets exposure near a meaningful discount to Strategy's own historical average cost — if bitcoin recovers even partway toward its prior highs, both the BTC stash's value and the stock's mNAV multiple have room to re-rate sharply higher, and no debt matures before 2027, buying time for that recovery.</p>
      </div>
      <div class="bb-panel bear">
        <p>Strategy is not a software company anymore — it is an undiversified, leveraged bet on a single volatile asset, wrapped in equity and debt instruments that add real fixed obligations (an estimated $1.1–1.5B/year in preferred dividends alone) on top of bitcoin's own volatility. The market cap trading at a discount to the bitcoin held (mNAV below 1.0x) breaks the accretive-issuance flywheel that powered years of share-price outperformance, turning further capital raises dilutive instead. Shares outstanding are already up 39% year-over-year, and the stock has fallen 82% from its 52-week high with a beta of 3.47 — one of the most volatile large-cap equities in the market — sitting on a roughly $14B unrealized loss on its core asset for the first time in years, with no operating business large enough to cushion a continued bitcoin downturn.</p>
      </div>
    `}
  ],

  finalAnalysis: {
    verdict: 'Verdict: Sell / Extreme-Risk Speculative',
    verdictColor: 'red',
    paragraph: "Strategy has transformed from a mid-sized analytics software company into a leveraged, single-asset bitcoin holding vehicle, and 2026 is the first real stress test of that structure. The company holds 847,363 bitcoin at an average cost of ~$75,600 each (~$64.1B total) — worth only about $50.0B at today's ~$59,000 bitcoin price, a roughly $14B unrealized loss that flowed through as a $12.77B trailing net loss under mark-to-market accounting. The stock has fallen 82% from its 52-week high, shares outstanding are up 39% year-over-year from continuous capital raises, and — critically — Strategy's market cap recently traded below the value of its own bitcoin holdings (mNAV under 1.0x), breaking the accretive-issuance flywheel that powered years of outperformance. The checklist is almost uniformly red: P/S (59x) and forward P/E (1.29x, an accounting artifact rather than a cheap multiple) are both extreme, and every profitability/return metric is deeply negative — though that's a function of non-cash bitcoin markdowns, not a failing operating business. The one genuine positive is that bitcoin holdings (~$50.0B) still cover total debt-plus-preferred obligations (~$15.8B) more than three times over, which is why a near-term forced liquidation looks unlikely even now. This is a legitimate, high-asymmetry bet on bitcoin's price recovering — but it is a bet on bitcoin, dressed up as an equity checklist, and right now that bet is underwater.",
    columns: [
      { title:'Why the Risk Score is 90/100', items:[
        "Beta 3.47 — one of the most volatile large-cap U.S. equities",
        "mNAV fell below 1.0x for the first time, breaking the accretive-issuance flywheel",
        "~$14B unrealized loss on the bitcoin position at current prices",
        "~$1.1–1.5B/year in fixed preferred dividends against a ~$490M revenue base"
      ]},
      { title:'Why Growth Potential is 45/100', items:[
        "Legacy software revenue growth only +6.8% TTM, ~3.4% 3-yr forecast — not the real story",
        "BTC Yield (bitcoin-per-share) +13.3% YTD 2026 despite the price crash",
        "Shares outstanding +39% YoY dilutes per-share upside even when BTC Yield is positive",
        "847,363 BTC held — still the largest corporate bitcoin position by far"
      ]},
      { title:'Why the Overall Score is 18/100', items:[
        "Valuation fit: P/B happens to land inside range, but every other multiple is extreme or an accounting artifact (14/100)",
        "Financial health/growth: deeply negative ROE/ROA and margins dominated by non-cash bitcoin markdowns (8/100)",
        "Qualitative moat/catalysts: real first-mover scale, but the core flywheel is broken and spot-ETF competition is genuine (35/100)",
        "Net: a leveraged, single-asset bet under real near-term stress, not a diversified business"
      ]}
    ]
  }
};

// ---- CRCL: hand-researched example report (static, no API call) ----
const CRCL_REPORT = {
  ticker: 'CRCL',
  name: 'Circle Internet Group, Inc.',
  live: false,
  headerStatusHTML: 'Tiefenanalyse: Circle Internet Group, Inc. (NYSE: CRCL) · Mkt Cap $15.57B · Daten Stand Ende Juni 2026 (stockanalysis.com, GuruFocus, SEC-Filings, CoinDesk, BusinessWire)',
  price: '$62.63',
  priceChange: '▼ -17.6% am 30.6. (Open USD Konsortium), -79% vom ATH $298.99 (Juni 2025)',

  gauges: {
    risk:    { value:80, tag:'High', tagColor:'red', color:'#ef4444',
      desc:"A 140-partner rival stablecoin (Open USD) backed by Visa, Mastercard, Coinbase, BlackRock and Stripe launched on the day of this analysis; the stock fell 17.6% on the news. Circle's most important distribution partner (Coinbase) is now also a competitor, and its contract is up for renewal. The business is still at breakeven, 79% off its IPO-year high, and excluded from 5 Russell Growth indexes." },
    growth:  { value:60, tag:'Moderate', tagColor:'amber', color:'#f59e0b',
      desc:"Revenue grew +51.5% TTM and USDC on-chain transaction volume exploded +263% YoY in Q1 2026 — genuine adoption signals. But 3-yr forward EPS growth consensus is only ~10%, interest-rate sensitivity limits margin expansion, and the competitive threat now arriving is concrete and well-funded." },
    overall: { value:32, tag:'Sell / Await Clarity', tagColor:'red', color:'#ef4444',
      desc:"Real underlying business, positive FCF, genuine network position — but expensive valuation, negative trailing earnings, and an existential competitive threat that just became concrete. The checklist can't price in the outcome of the Open USD battle; watching the next two quarters matters more than any ratio here." }
  },

  kpis: [
    { label:'Price', value:'$62.63' },
    { label:'Market Cap', value:'$15.57B' },
    { label:'P/E (TTM)', value:'N/A' },
    { label:'Fwd P/E', value:'51.1x' },
    { label:'P/FCF', value:'31.7x' },
    { label:'Revenue (TTM)', value:'$2.86B' },
    { label:'FCF (TTM)', value:'$490.7M' },
    { label:'USDC Circulation', value:'$77.0B (+28% YoY)' }
  ],

  scoreBreakdown: { valuation:7, financial:50, qualitative:40, overall:32, qualitativeAvailable:true },

  groups: {
    valuation: [
      { label:'P/E Ratio (TTM)', status:'red', value:'N/A', ideal:'Ideal: 20 – 40',
        note:"Trailing twelve months just barely negative (-$14.3M net income on $2.86B revenue) — Q1 2026 was already profitable at $55M, so the TTM number is a legacy of FY2025's IPO-related stock-comp charges ($424M one-off), not ongoing economics." },
      { label:'Forward P/E', status:'red', value:'51.1x', ideal:'Ideal: 20 – 30',
        note:"Well above range — at ~51x forward earnings the market is pricing in substantial USDC growth, with very little margin for the Coinbase contract renewal risk or Open USD competition now crystallizing." },
      { label:'PEG Ratio', status:'red', value:'~5.3x (implied)', ideal:'Ideal: 0.5 – 1.5',
        note:"Implied PEG of roughly 5.3x on ~10% consensus EPS growth — expensive even if the stablecoin TAM thesis is correct, because Circle's margins are compressed by paying out ~60% of reserve income to distribution partners." },
      { label:'P/B Ratio', status:'red', value:'4.53x', ideal:'Ideal: 0.5 – 1.5',
        note:"Well above the ideal band — expected for an asset-light platform, but at 4.5x book for a company still running a trailing net loss, the valuation is demanding." },
      { label:'P/S Ratio', status:'amber', value:'5.44x', ideal:'Ideal: 1.0 – 5.0',
        note:"Just outside the ideal band — close enough to be a borderline signal rather than a screaming red. Revenue is a clear and direct metric for Circle (almost entirely reserve income), so P/S is more meaningful here than for most fintech platforms." },
      { label:'EV/EBITDA', status:'red', value:'N/A (negative EBITDA)', ideal:'Ideal: 10 – 20',
        note:"EBITDA is currently negative (-4.7% EBITDA margin TTM) as the company digests IPO-related costs and distribution expenses; not a reliable signal until the business reaches sustained operating profitability." },
      { label:'P/FCF Ratio', status:'red', value:'31.7x', ideal:'Ideal: Below 10',
        note:"Well above the ideal ceiling — but worth noting that Circle does produce meaningful free cash flow ($490.7M TTM, 17% FCF margin), so this is a premium multiple on a real cash-generating asset, not a cash-burning growth story." }
    ],
    margins: [
      { label:'Gross Profit Margin', status:'green', value:'39.8%', ideal:'Ideal: 20% – 50%',
        note:"Inside the ideal range — this is the revenue-less-distribution-costs (RLDC) margin: Circle keeps roughly 40 cents of every dollar of reserve income after paying distribution partners (primarily Coinbase). In 2024, Coinbase alone received ~54 cents of every revenue dollar." },
      { label:'Operating Margin', status:'red', value:'-5.0%', ideal:'Ideal: 10% – 30%',
        note:"Negative, but driven largely by $424M of IPO-related stock-based compensation that hit FY2025; the underlying cash operating margin (reflected in the positive FCF margin) is more constructive." },
      { label:'Net Profit Margin', status:'red', value:'-2.8%', ideal:'Ideal: 5% – 20%',
        note:"Slightly negative on a trailing basis; Q1 2026 was already profitable at $55M net income, and management's forward guidance implies the IPO cost overhang clears in 2026." },
      { label:'EBITDA Margin', status:'red', value:'-4.7%', ideal:'Ideal: 20%+',
        note:"Negative and well below target — the EBITDA number is suppressed by the same IPO-era non-cash costs. Adjusted EBITDA for FY2025 was positive at $582M, reflecting the underlying cash economics more clearly." },
      { label:'FCF Margin', status:'green', value:'17.1%', ideal:'Ideal: 10% – 15%+',
        note:"Above target — one of the most genuinely encouraging metrics in the report. Circle generated $490.7M of free cash flow on $2.86B of revenue, demonstrating that the reserve-income model does convert to real cash even as GAAP earnings are suppressed by non-cash items." },
      { label:'Net Cash Position', status:'green', value:'$1.50B (debt-free)', ideal:'Context metric (no checklist range)',
        note:"$1.52B of cash against only $14.8M of total debt — a nearly debt-free balance sheet that gives Circle meaningful runway to absorb the Open USD disruption without a liquidity crisis, and to compete or eventually renegotiate the Coinbase distribution terms." }
    ],
    growth: [
      { label:'Revenue Growth (1-yr)', status:'green', value:'51.5%', ideal:'Ideal: 20%+',
        note:"Comfortably beats target — driven by USDC circulation growing 28% YoY and by higher interest rates boosting reserve income per coin. But 95%+ of revenue is tied to interest rates: a rate-cutting cycle compresses revenue even if USDC supply keeps growing." },
      { label:'Revenue CAGR (3-yr)', status:'green', value:'~43% trail / 25.6% fwd est.', ideal:'Ideal: 20%+',
        note:"Trailing 3-yr CAGR (from 2022's ~$772M base to 2025's $2.75B) is ~52%; the forward 3-yr consensus estimate of 25.6% is more relevant and still clears the ideal floor — though the Open USD launch arrived after those estimates were set." },
      { label:'Revenue CAGR (5-yr)', status:'green', value:'Sehr hoch (frühe Basis)', ideal:'Ideal: 20%+',
        note:"Circle has grown from a small base, but the company only IPO'd in June 2025 and consistent public 5-yr data isn't available — historical growth from its early stablecoin days was explosive, though not repeatable from today's $15B market-cap scale." },
      { label:'EPS Growth', status:'red', value:'~10% (3-yr fwd consensus)', ideal:'Ideal: 20%+',
        note:"The 3-yr forward EPS growth consensus of ~10% is well below target — the challenge is structural: USDC distribution costs (paid to Coinbase and others) constrain how much of revenue growth flows through to earnings, and Open USD's arrival makes the distribution-cost renegotiation harder, not easier." },
      { label:'Return on Equity', status:'red', value:'-3.0%', ideal:'Ideal: 12% – 20%+',
        note:"Negative on a trailing basis due to the IPO-year net loss — improving but not yet at target." },
      { label:'Return on Assets', status:'red', value:'-0.1%', ideal:'Ideal: 5% – 10%+',
        note:"Essentially breakeven, reflecting how the business's real asset (USDC on-chain adoption and reserve income) doesn't show up cleanly on a traditional balance sheet." }
    ]
  },

  deepDive: [
    { title: 'Business Model — How Circle Makes Money', html: `
      <p>Circle is the issuer of USDC, the second-largest dollar stablecoin by market capitalization (~$77B in circulation), and EURC, a euro-denominated stablecoin. Its business model is straightforward in concept and structurally concentrated in practice:</p>
      <ul>
        <li><strong>Reserve income (95%+ of revenue):</strong> every USDC in circulation is backed 1-for-1 by cash or short-term U.S. Treasury bills. Circle earns the interest on those reserves — roughly $77B × the prevailing short-term interest rate. As of Q1 2026, this generated ~$694M in a single quarter. Critically, a meaningful portion (~55–60%) of that income is paid out to distribution partners under revenue-share agreements — most importantly, Coinbase.</li>
        <li><strong>Other revenue (~5%):</strong> developer-platform products including Circle Accounts, programmable wallets, and the Cross-Chain Transfer Protocol (CCTP), plus transaction and integration fees. Guided to $150–170M for full-year 2026.</li>
      </ul>
      <p>In plain English: Circle is a narrow-margin toll booth on dollar-denominated stablecoins. The "toll" is the interest rate on ~$77B of reserves; the problem is that most of that toll gets paid to the companies that put money into USDC in the first place (exchanges, wallets, fintechs), leaving Circle with roughly 40 cents on the dollar — and that share is now under competitive pressure for the first time.</p>
    `},
    { title: 'Moat &amp; Competition', html: `
      <p>Circle's competitive advantages are real but narrower than they appear: years of regulatory groundwork (licenses in the US, EU, Japan, Singapore, and Canada), established trust as the most audited dollar stablecoin, deep DeFi/payments integrations, and genuine network effects from $21.5 trillion of annualized on-chain USDC transaction volume. What it does <em>not</em> have is any meaningful IP or switching cost that prevents an equally compliant competitor from cutting the distribution economics it relies on.</p>
      <table class="comp-table">
        <tr><th>Competitor</th><th>Position</th><th>How it competes with Circle</th></tr>
        <tr><td>Tether (USDT)</td><td>#1 stablecoin, ~$120B+ circulation</td><td>Dominant by volume; less regulated, which is simultaneously its weakness (compliance-conscious institutions avoid it) and its flexibility (keeps 100% of reserve income itself).</td></tr>
        <tr><td>Open USD (OUSD) — "Open Standard" consortium</td><td>Newly launched (Jun 30, 2026), 140+ partners</td><td>Directly designed to undercut Circle: Open USD shares nearly all reserve income back to distribution partners, keeping only a management fee — the opposite of Circle's model. Backed by Visa, Mastercard, Stripe, BlackRock, BNY, Coinbase, Google, Shopify, and 130+ others.</td></tr>
        <tr><td>PayPal USD (PYUSD)</td><td>PayPal's own stablecoin</td><td>Targets PayPal's ~400M user base; still small but shows that large platforms are building their own stablecoins rather than distributing USDC.</td></tr>
      </table>
      <p><strong>The Coinbase problem:</strong> Coinbase holds roughly 22% of total USDC supply and under the distribution agreement receives 100% of reserve income on that slice plus 50% of the rest — amounting to roughly 54 cents of every dollar Circle earns. The contract renews on a multi-year cycle, with the next renewal later in 2026. Coinbase is simultaneously <em>the most important revenue-sharing partner Circle has</em> and <em>a founding member of the Open USD consortium</em>. When that contract comes up for renewal, Coinbase holds all the negotiating leverage.</p>
    `},
    { title: 'Catalysts — Next 12 Months', html: `
      <ul>
        <li><strong>Coinbase distribution contract renewal:</strong> the single biggest swing factor — if Coinbase shifts distribution toward Open USD or renegotiates worse terms for Circle, both revenue and margin could contract materially. A renewal on the same or better terms would remove the #1 tail risk overnight.</li>
        <li><strong>Open USD actual launch and adoption:</strong> announced June 30, 2026, but not yet live on-chain — how quickly (or slowly) Open USD actually accumulates circulation will determine how existential the threat really is. Ark Invest researchers already questioned whether a consortium model can execute as fast as a single issuer.</li>
        <li><strong>U.S. stablecoin regulation (GENIUS Act):</strong> if passed, creates a formal legal framework for "payment stablecoins" with bank-like compliance requirements — Circle, already licensed and audited, would benefit versus less-compliant issuers; but could also raise costs for everyone.</li>
        <li><strong>Interest rate path:</strong> Federal Reserve rate cuts compress Circle's reserve income per coin even as USDC circulation grows — the two forces work in opposite directions, and the net effect will show up clearly in quarterly revenue-per-USDC metrics.</li>
        <li><strong>USDC circulation and DeFi adoption:</strong> Q1 2026 on-chain transaction volume was $21.5 trillion (+263% YoY) — if that adoption pace continues, USDC becomes embedded in enough protocols that switching to Open USD becomes technically complex even if economically attractive.</li>
        <li><strong>Russell index reinclusion:</strong> Circle dropped out of 5 Russell Growth indexes in mid-2026, creating forced selling; a bounce in market cap could trigger reinclusion and reverse those flows.</li>
      </ul>
    `},
    { title: 'Asymmetry Check', html: `
      <p>The floor here is more meaningful than for MSTR: Circle has $490M of trailing free cash flow, $1.5B of net cash, no meaningful debt, and a genuinely embedded stablecoin used by real counterparties in real financial flows ($21.5 trillion of on-chain volume in a single quarter). That's not a zero. A reasonable worst case is that Open USD captures meaningful market share and forces down the Coinbase revenue share, compressing margins further but not destroying the business entirely — the regulatory compliance moat and existing DeFi integrations give USDC stickiness that institutional investors and protocol treasuries don't switch away from overnight.</p>
      <p>The ceiling is genuinely large: stablecoins are widely expected to scale from today's ~$250B total market to trillions over the next decade as global payment rails migrate on-chain. If USDC captures even a single-digit percentage of global dollar payment flows, the reserve income at those volumes would dwarf today's numbers. The key question the market is now trying to price: does Circle retain enough of the economic upside as issuance scales, or does Open USD's model re-price the entire industry to near-zero distribution margin? That question doesn't have a 12-month answer yet, which is why the stock fell 17.6% in a day on a product announcement rather than a revenue miss.</p>
    `},
    { title: 'Deals, Backlog &amp; Major Partnerships', html: `
      <ul>
        <li><strong>Coinbase distribution agreement:</strong> Circle's single most important commercial relationship — Coinbase receives ~54 cents of every revenue dollar under terms that give it 100% of reserve income on directly-held USDC plus a 50/50 split on the remainder. Contract is up for renewal later in 2026 under circumstances far more hostile than its last renewal, given Coinbase's simultaneous role as an Open USD launch partner.</li>
        <li><strong>Open Standard / Open USD:</strong> Coinbase is a founding partner in this 140-member competing stablecoin consortium, launched June 30, 2026. Other partners include Visa, Mastercard, Stripe, BlackRock, BNY, Standard Chartered, Google, Shopify, Ripple, Solana Foundation, Aave, MetaMask, and 120+ others. Open USD plans to launch on Solana, Polygon, Aptos, and Stellar.</li>
        <li><strong>EURC and European expansion:</strong> Circle is the dominant regulated euro stablecoin issuer under the EU's MiCA framework — an increasingly valuable regulatory moat as European jurisdictions require stablecoin issuers to hold EU licenses that Tether and new entrants don't yet have.</li>
        <li><strong>Developer platform (CCTP, Circle Accounts, programmable wallets):</strong> the "other revenue" segment, growing toward $150–170M/year in 2026, is Circle's bet on capturing more of the payment stack rather than just issuing the underlying coin.</li>
      </ul>
    `},
    { title: 'Bull vs. Bear Case', html: `
      <div class="bb-tabs">
        <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
        <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
      </div>
      <div class="bb-panel bull active">
        <p>USDC is the most trusted, most regulated, most deeply integrated dollar stablecoin outside of Tether — and Tether's lack of U.S. compliance means Circle wins every jurisdiction that demands a licensed issuer. The stock is down 79% from its IPO-year high on a single competitive announcement from a consortium that has yet to launch a single dollar of stablecoin in circulation. Meanwhile, USDC's Q1 2026 on-chain transaction volume grew 263% year-over-year to $21.5 trillion — the adoption is real and compounding. If Open USD proves slow to gain traction (historically, stablecoin networks are sticky), the Coinbase contract renews on reasonable terms, and U.S. stablecoin regulation formalizes Circle's compliance moat, the business that generated $490M of free cash flow last year at a $15B market cap isn't obviously a bad deal.</p>
      </div>
      <div class="bb-panel bear">
        <p>Circle's entire business model is a bet that it can keep extracting a meaningful toll from the interest on dollar reserves it doesn't own. Open USD's model — sharing nearly all reserve income with distribution partners — directly attacks the only negotiating lever Circle has with Coinbase, Binance, and every other major distributor. If the Coinbase contract renews on Open USD-style terms (keeping near-zero margin for the issuer), Circle's ~40% RLDC margin collapses to near-zero at the same moment a 140-member consortium is actively recruiting every major platform away. The GENIUS Act can create regulatory clarity, but it can't protect Circle's economics if its best distribution partner defects. At 51x forward earnings with a structural margin compression event on the horizon, the stock still isn't cheap even after a 79% decline.</p>
      </div>
    `}
  ],

  finalAnalysis: {
    verdict: 'Verdict: Sell / Await Clarity',
    verdictColor: 'red',
    paragraph: "Circle built a genuinely important piece of financial infrastructure — the second-largest dollar stablecoin, deeply embedded in DeFi protocols and used by serious institutional counterparties, with $21.5 trillion of on-chain transaction volume in Q1 2026 alone and $490M of trailing free cash flow from a nearly debt-free balance sheet. But on June 30, 2026, the competitive threat that had been building for months became concrete: Open Standard launched Open USD, a partner-governed stablecoin backed by Visa, Mastercard, Stripe, BlackRock, BNY, Coinbase, and 130+ other institutions — explicitly designed to share nearly all reserve income with distribution partners, undercutting the economics Circle depends on. The twist: Coinbase, which receives roughly 54 cents of every dollar Circle earns and whose distribution contract is up for renewal later this year, is a founding Open USD partner. The checklist picture is deeply split: financial health metrics — FCF margin (17.1%), gross margin (39.8%), a $1.5B net-cash balance sheet — are genuinely decent; but every valuation multiple (forward P/E 51x, P/FCF 32x, implied PEG ~5x) asks you to pay up for a business whose margin structure is now under the most direct competitive pressure it has ever faced. Revenue growth is impressive (+51.5% TTM), but 95% of it is interest income that compresses with rate cuts and dilutes when distribution partners extract more of it. Until the Coinbase contract outcome, the Open USD adoption rate, and the GENIUS Act regulatory framework are clearer, the risk-reward doesn't favor buying — even at a 79% discount from the IPO-year high.",
    columns: [
      { title:'Why the Risk Score is 80/100', items:[
        "Open USD consortium launched Jun 30 — 140+ partners including Circle's own largest distributor (Coinbase)",
        "Coinbase distribution contract up for renewal: holds all negotiating leverage",
        "Revenue 95%+ tied to interest rates — rate cuts directly compress income",
        "Dropped out of 5 Russell Growth indexes; stock -79% from Jun 2025 ATH"
      ]},
      { title:'Why Growth Potential is 60/100', items:[
        "Revenue +51.5% TTM; USDC on-chain volume +263% YoY in Q1 2026",
        "USDC circulation $77B (+28% YoY) — real adoption still growing",
        "3-yr forward revenue consensus still 25.6% even after Open USD news",
        "EURC growing under MiCA — regulatory moat in EU"
      ]},
      { title:'Why the Overall Score is 32/100', items:[
        "Valuation fit: almost entirely red — 51x fwd P/E, 32x P/FCF on a contested business (7/100)",
        "Financial health/growth: revenue growth strong, FCF real, but margins under structural pressure (50/100)",
        "Qualitative moat/catalysts: regulatory compliance is real, but Open USD arrival makes the outcome genuinely unclear (40/100)",
        "Net: wait for Coinbase renewal outcome and Open USD adoption data before re-evaluating"
      ]}
    ]
  }
};

// ---- CRWV: AI-researched report (Claude training knowledge, Stand ca. Q3 2025) ----
const CRWV_REPORT = {
  ticker: 'CRWV',
  name: 'CoreWeave, Inc.',
  live: false,
  aiGenerated: true,
  headerStatusHTML: 'KI-Tiefenanalyse: CoreWeave, Inc. (NASDAQ: CRWV) · Mkt Cap ~$75B · Quelle: Claude-Trainingswissen (Stand ca. Q3 2025)',
  price: '~$155 (Trainingsdaten — bitte live verifizieren)',
  priceChange: '52-Wo.-Bereich ca. $38 – $175 (Trainingsdaten)',

  gauges: {
    risk:    { value:72, tag:'High', tagColor:'red', color:'#ef4444',
      desc:"CoreWeave carries very high financial risk driven by massive debt obligations (~$8B+) taken on to fund GPU infrastructure buildout, extreme customer concentration (Microsoft represents ~60%+ of revenue), and negative free cash flow due to capital-intensive operations. The company's ability to service debt depends entirely on continued hyperscaler demand for GPU cloud capacity." },
    growth:  { value:85, tag:'Strong', tagColor:'green', color:'#22c55e',
      desc:"CoreWeave is among the fastest-growing infrastructure companies in modern history, with revenue scaling from ~$500M in 2023 to ~$1.9B in 2024 and consensus estimates pointing toward ~$4–5B for 2025. The AI compute demand wave, long-term contracted backlog of ~$15B+, and expanding customer base beyond Microsoft underpin exceptional near-term growth visibility." },
    overall: { value:42, tag:'Hold / Speculative', tagColor:'amber', color:'#f59e0b',
      desc:"CoreWeave is a high-conviction AI infrastructure play with explosive growth but deeply challenged fundamentals including negative margins, extreme leverage, and a stretched valuation. The stock is suitable only for investors with high risk tolerance who believe in sustained AI compute demand; the risk/reward is asymmetric but skewed by balance sheet fragility." }
  },

  kpis: [
    { label:'Price',        value:'~$155' },
    { label:'Market Cap',   value:'~$75B' },
    { label:'P/E (TTM)',    value:'N/A' },
    { label:'Fwd P/E',      value:'N/A' },
    { label:'Revenue (TTM)',value:'~$2.4B' },
    { label:'EPS (TTM)',    value:'~-$1.90' },
    { label:'Gross Margin', value:'~55%' },
    { label:'FCF Margin',   value:'~-200%+' }
  ],

  scoreBreakdown: { valuation:14, financial:29, qualitative:68, overall:42, qualitativeAvailable:true },

  groups: {
    valuation: [
      { label:'P/E Ratio (TTM)', status:'na', value:'N/A', ideal:'Ideal: 20 – 40',
        note:"CoreWeave is not yet profitable on a GAAP net income basis; negative earnings make a trailing P/E ratio undefined and therefore excluded from scoring." },
      { label:'Forward P/E', status:'na', value:'N/A', ideal:'Ideal: 20 – 30',
        note:"Consensus analyst estimates do not yet project positive GAAP EPS for 2025; the company is expected to remain net-loss negative in the near term as depreciation and interest expense weigh heavily." },
      { label:'PEG Ratio', status:'na', value:'N/A', ideal:'Ideal: 0.5 – 1.5',
        note:"PEG ratio is undefined due to negative earnings. Growth is exceptional but cannot be expressed in a P/E-to-growth framework without a positive P/E base." },
      { label:'P/B Ratio', status:'red', value:'~25x', ideal:'Ideal: 0.5 – 1.5',
        note:"At ~$75B market cap vs. ~$3B book equity (heavily eroded by accumulated losses), P/B is approximately 25x — far outside the ideal range, reflecting purely a growth/optionality premium." },
      { label:'P/S Ratio', status:'red', value:'~31x', ideal:'Ideal: 1.0 – 5.0',
        note:"With ~$2.4B TTM revenue and a ~$75B market cap, P/S is approximately 31x — roughly 6x the upper bound. Even on 2025 forward revenue of ~$4.5B the forward P/S is ~17x." },
      { label:'EV/EBITDA', status:'red', value:'~60x', ideal:'Ideal: 10 – 20',
        note:"Enterprise value is elevated by ~$8B+ in debt; EBITDA is positive but modest relative to the capital base. EV/EBITDA of ~60x is far outside the ideal range." },
      { label:'P/FCF Ratio', status:'red', value:'Negative FCF', ideal:'Ideal: Below 10',
        note:"CoreWeave generates strongly negative free cash flow as capex on GPU clusters dwarfs operating cash inflows. P/FCF is undefined and negative; scored red." }
    ],
    margins: [
      { label:'Gross Profit Margin', status:'green', value:'~55%', ideal:'Ideal: 20% – 50%',
        note:"Gross margin of ~55% is above the ideal ceiling of 50% — still green in spirit and reflects strong pricing power on GPU cloud contracts. The checklist's range was built around hardware/industrial businesses, but this is a genuine competitive strength." },
      { label:'Operating Margin', status:'red', value:'~-40%', ideal:'Ideal: 10% – 30%',
        note:"Heavy depreciation on GPU assets (~$600M+ annually) and stock-based compensation drive operating losses deeply negative. Operating margin of approximately -40% is far below the floor." },
      { label:'Net Profit Margin', status:'red', value:'~-65%', ideal:'Ideal: 5% – 20%',
        note:"Net margin is deeply negative, further weighed down by ~$500M+ in annual interest expense on the debt stack. At ~-65% the company is burning significant capital." },
      { label:'EBITDA Margin', status:'amber', value:'~18%', ideal:'Ideal: 20%+',
        note:"EBITDA margin of ~18% sits just below the 20% floor; the amber threshold is 14% (floor×0.7), so ~18% qualifies as amber — a positive signal amid otherwise red margins." },
      { label:'FCF Margin', status:'red', value:'~-210%', ideal:'Ideal: 10% – 15%+',
        note:"CoreWeave is spending over $5B annually on capex to build GPU infrastructure while generating ~$2.4B in revenue — resulting in FCF margin of approximately -210%. Structurally expected for the buildout phase but scored red." },
      { label:'Balance Sheet / Context', status:'red', value:'~$8B+ debt, ~$1B cash', ideal:'Context metric (no checklist range)',
        note:"CoreWeave carries approximately $8–9B in total debt (largely equipment financing used to purchase NVIDIA GPUs), against roughly $1B in cash. Net debt/EBITDA is extremely elevated (~15–20x). This is the single biggest financial risk factor." }
    ],
    growth: [
      { label:'Revenue Growth (1-yr)', status:'green', value:'~270%', ideal:'Ideal: 20%+',
        note:"Revenue grew from ~$500M in 2023 to ~$1.9B in 2024, an approximately 270% increase — one of the fastest-growing public companies by revenue. Clearly exceeds the 20% floor." },
      { label:'Revenue CAGR (3-yr)', status:'green', value:'~200%+', ideal:'Ideal: 20%+',
        note:"From effectively near-zero commercial revenue in 2021 to ~$1.9B in 2024, the 3-year CAGR is extraordinary — well above 20%." },
      { label:'Revenue CAGR (5-yr)', status:'green', value:'~150%+ est.', ideal:'Ideal: 20%+',
        note:"CoreWeave only began scaling meaningfully around 2021–2022, but from its earliest commercial revenues the 5-year CAGR would be hyperbolic — well above the 20% threshold." },
      { label:'EPS Growth (YoY)', status:'na', value:'N/A', ideal:'Ideal: 20%+',
        note:"EPS is negative and becoming more negative in absolute dollar terms as scale increases depreciation and interest. EPS growth YoY is not meaningful given a negative base; excluded from scoring." },
      { label:'Return on Equity', status:'red', value:'~-60%', ideal:'Ideal: 12% – 20%+',
        note:"With accumulated net losses, equity base is thin and ROE is deeply negative. The negative ROE reflects pre-profitability infrastructure scaling, not operational decay, but still scores red under mechanical rules." },
      { label:'Return on Assets', status:'red', value:'~-7%', ideal:'Ideal: 5% – 10%+',
        note:"Total assets are ~$14B+ (dominated by GPU equipment), and with net losses of ~$1.5B+, ROA is approximately -7% to -10%. Below the floor threshold." }
    ]
  },

  deepDive: [
    { title: 'Business Model — How CoreWeave Makes Money', html: `
      <p>CoreWeave is a specialized cloud computing company focused exclusively on GPU-accelerated compute infrastructure. Unlike general-purpose hyperscalers (AWS, Azure, GCP), CoreWeave was purpose-built from the ground up to serve AI/ML workloads, offering bare-metal GPU access and Kubernetes-orchestrated clusters at massive scale. The company generates revenue primarily through long-term capacity reservation contracts with large enterprise and hyperscaler customers who commit to paying for GPU compute hours over multi-year periods, providing strong revenue visibility.</p>
      <p>The core product is access to large-scale NVIDIA GPU clusters — including H100 and the latest H200 and GB200 Blackwell architecture GPUs — deployed in CoreWeave-operated data centers. Customers pay per GPU-hour or under committed capacity arrangements. The company has been a preferred early partner of NVIDIA and benefits from priority GPU allocation, which has been a significant moat during the supply-constrained AI buildout era of 2023–2025.</p>
      <p>Beyond raw compute, CoreWeave has expanded its platform to include CoreWeave Cloud (CWC) managed services, networking infrastructure (high-bandwidth InfiniBand clusters for distributed training), and storage solutions optimized for AI workflows. The company also acquired Weights &amp; Biases (wandb) in early 2025 for ~$1.7B, adding an MLOps/experiment-tracking SaaS layer — a strategic move to capture more of the AI development stack and increase switching costs.</p>
      <p>Revenue model economics are capital-intensive: CoreWeave finances GPU purchases with debt (equipment-backed loans), depreciates the GPUs over ~5 years, and earns a spread between the cost of debt service plus depreciation and the contracted compute revenue. This model works well at scale with high utilization but creates enormous financial leverage risk during demand softness or technology transitions.</p>
    `},
    { title: 'Moat &amp; Competition', html: `
      <p>CoreWeave's competitive moat rests on three pillars: early-mover scale in GPU cloud infrastructure, preferential NVIDIA partnership (CoreWeave is one of NVIDIA's largest external customers globally), and long-term contracted backlog that locks in revenue and makes customer switching costly mid-contract.</p>
      <table class="comp-table">
        <tr><th>Competitor</th><th>Position</th><th>How it competes with CoreWeave</th></tr>
        <tr><td>Amazon Web Services (AWS)</td><td>Dominant public cloud, #1 by revenue share</td><td>Offers GPU compute through EC2 P/Trn instances plus proprietary Trainium/Inferentia chips. AWS is a generalist; large AI labs often find CoreWeave's purpose-built clusters more cost-effective and performant for pure training workloads.</td></tr>
        <tr><td>Microsoft Azure</td><td>CoreWeave's largest customer (~62% of revenue) and simultaneous competitor</td><td>Azure offers massive GPU capacity through its own NVIDIA partnership and OpenAI infrastructure. The customer-competitor dynamic is complex: Microsoft uses CoreWeave as an overflow/specialist provider but is also building internal capacity — a key concentration and competitive risk.</td></tr>
        <tr><td>Lambda Labs / Crusoe / Voltage Park</td><td>Specialized GPU cloud startups, smaller scale</td><td>Compete at smaller scale for AI compute dollars. None has CoreWeave's scale, balance sheet, or NVIDIA relationship, but they apply pricing pressure in the spot/on-demand segment and target the same AI lab customer base.</td></tr>
      </table>
      <p><strong>Bottom line:</strong> CoreWeave has a <strong>narrow but real moat</strong> built on scale, NVIDIA preferential access, and contracted backlog. However, the moat is technology-dependent (NVIDIA GPU cycles), customer-concentration-vulnerable, and potentially eroded by hyperscaler self-sufficiency over a 3–5 year horizon. The Weights &amp; Biases acquisition represents a strategic attempt to widen the moat by moving up the stack.</p>
    `},
    { title: 'Catalysts — Next 12 Months', html: `
      <ul>
        <li><strong>Blackwell GPU ramp:</strong> CoreWeave's deployment of NVIDIA GB200/GB300 NVL72 clusters gives it next-generation AI training capacity in extreme demand; successful large-scale Blackwell deployments should drive revenue acceleration in H2 2025.</li>
        <li><strong>Customer diversification beyond Microsoft:</strong> Reducing the ~60% Microsoft revenue concentration through new contracts with OpenAI, Meta, Google DeepMind, or large enterprise AI users is the key de-risking catalyst that markets would reward with multiple expansion.</li>
        <li><strong>Weights &amp; Biases integration:</strong> Cross-selling W&amp;B's MLOps platform to CoreWeave's compute customer base creates a stickier platform; successful integration and revenue synergies would demonstrate the acquisition thesis.</li>
        <li><strong>Path to positive free cash flow:</strong> As the capex buildout cycle matures and utilization rates on existing GPU clusters improve, the company could show FCF inflection in late 2025 or 2026 — a major potential re-rating event.</li>
        <li><strong>Contract backlog updates:</strong> Any announcements expanding the reported $15B+ contracted backlog or extending contract durations would signal demand durability and support the valuation.</li>
        <li><strong>Potential index inclusion:</strong> As a newly public large-cap company (IPO March 2025), Russell and S&amp;P index inclusion events could drive forced institutional buying.</li>
      </ul>
    `},
    { title: 'Asymmetry Check', html: `
      <p><strong>Downside floor:</strong> If CoreWeave's two largest customers (Microsoft and OpenAI) significantly reduce their capacity reservations — either through internal infrastructure builds or due to AI demand disappointment — revenue could fall sharply while fixed debt obligations remain. With ~$8B+ in debt and negative FCF, a 30–40% revenue shortfall could create genuine solvency questions or require dilutive equity raises. The floor scenario involves a stock that could decline 60–80% from current levels, particularly if the GPU compute supply/demand balance shifts toward oversupply as multiple players build capacity simultaneously.</p>
      <p><strong>Upside ceiling:</strong> The bull case posits CoreWeave as the AWS of the AI era — a purpose-built cloud that captures the structural multi-decade shift to GPU-accelerated computing. If AI training and inference demand grows 5–10x over the next five years, CoreWeave's contracted infrastructure and NVIDIA relationship position it to scale revenue to $20B+ with improving margins as depreciation cycles complete. In this scenario, the stock could 3–5x from current levels as the company achieves profitability and the market ascribes a premium multiple to its high-margin contracted revenue base. The asymmetry is broadly favorable for long-duration investors with the balance sheet risk tolerance, but near-term downside is severe if growth disappoints even modestly.</p>
    `},
    { title: 'Deals, Backlog &amp; Major Partnerships', html: `
      <ul>
        <li><strong>Microsoft (largest customer):</strong> Multi-year capacity reservation agreement reportedly worth several billion dollars; Microsoft accounted for ~62% of CoreWeave's 2024 revenue (~$1.2B). The relationship predates CoreWeave's public listing and underpins the company's financial model.</li>
        <li><strong>OpenAI:</strong> CoreWeave is a significant compute provider for OpenAI's model training infrastructure, with a reported multi-year contract — strategically important given OpenAI's continued model scaling ambitions.</li>
        <li><strong>NVIDIA strategic partnership:</strong> CoreWeave is among NVIDIA's largest GPU customers globally and receives preferential access to new GPU generations. NVIDIA has also been an investor in CoreWeave, creating alignment of interests.</li>
        <li><strong>Contracted backlog ~$15B+:</strong> As of the IPO filing (early 2025), CoreWeave disclosed total remaining performance obligations exceeding $15 billion, providing approximately 3–4 years of revenue visibility at current run-rates.</li>
        <li><strong>Weights &amp; Biases acquisition (~$1.7B):</strong> Closed in early 2025, this acquisition of the leading ML experiment-tracking and model management platform adds ~$100M ARR and strategic platform depth.</li>
        <li><strong>IBM &amp; enterprise partnerships:</strong> Announced enterprise-facing partnerships with IBM and others to extend GPU cloud access to traditional enterprise AI customers, diversifying beyond pure AI lab revenue.</li>
      </ul>
    `},
    { title: 'Bull vs. Bear Case', html: `
      <div class="bb-tabs">
        <div class="bb-tab bull active" data-tab="bull">🐂 Bull Case</div>
        <div class="bb-tab bear" data-tab="bear">🐻 Bear Case</div>
      </div>
      <div class="bb-panel bull active">
        <p>CoreWeave is uniquely positioned as the only at-scale, pure-play GPU cloud provider at a moment when demand for AI compute is growing exponentially. The $15B+ contracted backlog provides multi-year revenue visibility that most early-stage hypergrowth companies lack entirely. NVIDIA's preferential GPU allocation to CoreWeave creates a real barrier to entry that competitors cannot easily replicate. As the Blackwell GPU generation ramps and older H100 fleets complete their depreciation cycles, unit economics will improve substantially, and the company could achieve its first positive FCF quarters in 2026. The Weights &amp; Biases acquisition positions CoreWeave as a full AI development platform, not just a commodity compute provider, which warrants a premium multiple to pure infrastructure peers.</p>
      </div>
      <div class="bb-panel bear">
        <p>CoreWeave's entire financial architecture depends on a handful of customers — primarily Microsoft — continuing to pay for contracted GPU capacity while the company services $8B+ in debt with negative cash flows. Any slowdown in AI capex spending, Azure's decision to reduce reliance on external GPU providers, or a faster-than-expected NVIDIA GPU technology cycle that renders current infrastructure obsolete could trigger a liquidity crisis. The IPO valuation of ~$75B implies perfection: if revenue growth decelerates from 270% to even 80% year-over-year, the stock would face severe multiple compression. Furthermore, the competitive landscape is intensifying — AWS, Google, and Azure are all aggressively expanding GPU capacity — which could compress CoreWeave's pricing power precisely when it needs margin improvement to service debt.</p>
      </div>
    `}
  ],

  finalAnalysis: {
    verdict: 'Verdict: Hold / Speculative — High Risk, High Reward AI Infrastructure Play',
    verdictColor: 'amber',
    paragraph: "CoreWeave represents one of the most compelling and simultaneously most dangerous investment opportunities in the public markets as of mid-2025. The company has achieved hyperbolic revenue growth — scaling from near-zero to ~$2.4B in TTM revenue in just three years — by positioning itself at the epicenter of the AI compute buildout that is defining this technological era. Its purpose-built GPU cloud infrastructure, preferential NVIDIA partnership, and $15B+ contracted backlog are genuine competitive assets that justify investor attention. However, the financial profile is deeply concerning by any conventional measure. The company is GAAP net-loss negative with a net margin of approximately -65%, generates strongly negative free cash flow as it deploys $5B+ annually in capex to acquire and deploy GPU clusters, and carries approximately $8–9B in total debt. The annual interest burden alone (~$500M+) represents more than 20% of current revenue, creating a fragile financial structure where any revenue shortfall could cascade into distress. The customer concentration risk is equally alarming: approximately 62% of revenue from Microsoft means that a single customer's strategic decision could fundamentally alter the company's financial trajectory. On valuation, CoreWeave is priced for perfection — trading at ~31x trailing revenue and ~17x forward revenue. These multiples are only justifiable if the company successfully executes its path to profitability while maintaining growth rates of 80–100% annually for the next two to three years. The qualitative story is genuinely powerful: AI training and inference compute demand is growing faster than anyone anticipated, and CoreWeave's infrastructure investments are today generating contracted revenue. For risk-tolerant, long-duration investors who believe in the secular AI compute thesis, CoreWeave merits a speculative position with a 3–5 year horizon. For most investors, the combination of extreme leverage, customer concentration, negative cash flows, and stretched valuation warrants a Hold/Avoid stance until either valuation normalizes on revenue growth or the company demonstrates a credible path to positive FCF.",
    columns: [
      { title:'Why the Risk Score is 72/100 (High)', items:[
        "~$8–9B in total debt with negative FCF creates genuine solvency risk if revenue growth decelerates or major customers reduce capacity orders",
        "Microsoft customer concentration (~62% of revenue) means a single counterparty decision could cause a 50%+ revenue shock with fixed debt obligations unchanged",
        "GPU technology cycle risk: if NVIDIA's next architecture renders current infrastructure economically uncompetitive before depreciation cycles complete, asset values could impair rapidly",
        "IPO valuation leaves no margin of error; any gap between projected and actual revenue growth will be punished severely"
      ]},
      { title:'Why Growth Potential is 85/100 (Strong)', items:[
        "Revenue grew ~270% year-over-year in 2024 and consensus points to ~100%+ growth in 2025 — among the fastest-growing large-cap companies on record",
        "$15B+ contracted backlog provides 3–4 years of revenue visibility at current run-rates, de-risking near-term growth assumptions significantly",
        "Structural tailwind of AI compute demand growing exponentially as foundation models scale and enterprise AI deployment accelerates",
        "Weights &amp; Biases acquisition adds ~$100M ARR and creates cross-sell platform opportunity that could accelerate revenue expansion over time"
      ]},
      { title:'Why the Overall Score is 42/100', items:[
        "Valuation score of 14/100: 4 metrics are red (P/B ~25x, P/S ~31x, EV/EBITDA ~60x, negative FCF), 3 are na (no P/E base); no valuation metric is green or amber",
        "Financial score of 29/100: deeply negative operating margins (-40%), net margins (-65%), and FCF margins (-210%); only gross margin (green) and EBITDA margin (amber) provide partial credit",
        "Qualitative score of 68/100 reflects real competitive advantages — NVIDIA partnership, purpose-built infrastructure, $15B+ contracted backlog, and AI market tailwinds",
        "The 42/100 overall accurately captures the tension: extraordinary growth potential in a strategically important market, offset by financial fragility and a valuation with zero margin for error"
      ]}
    ]
  }
};

const STATIC_REPORTS = { DELL: DELL_REPORT, HIMS: HIMS_REPORT, MSTR: MSTR_REPORT, CRCL: CRCL_REPORT, CRWV: CRWV_REPORT };

// ---- All tickers this tool can analyze, for the "Alle Aktien" picker ----
// "manual" = hand-researched static report (works without an API key).
// "live" = known to work on the free Financial Modeling Prep plan, scored automatically.
const KNOWN_TICKERS = [
  { ticker:'DELL', name:'Dell Technologies Inc.', type:'manual' },
  { ticker:'HIMS', name:'Hims & Hers Health, Inc.', type:'manual' },
  { ticker:'MSTR', name:'Strategy Inc. (MicroStrategy)', type:'manual' },
  { ticker:'CRCL', name:'Circle Internet Group, Inc.', type:'manual' },
  { ticker:'CRWV', name:'CoreWeave, Inc.', type:'manual' },
  { ticker:'AAPL', name:'Apple Inc.', type:'live' },
  { ticker:'MSFT', name:'Microsoft Corporation', type:'live' },
  { ticker:'NVDA', name:'NVIDIA Corporation', type:'live' },
  { ticker:'AMZN', name:'Amazon.com, Inc.', type:'live' },
  { ticker:'GOOGL', name:'Alphabet Inc.', type:'live' },
  { ticker:'META', name:'Meta Platforms, Inc.', type:'live' },
  { ticker:'TSLA', name:'Tesla, Inc.', type:'live' },
  { ticker:'AMD', name:'Advanced Micro Devices, Inc.', type:'live' },
  { ticker:'SMCI', name:'Super Micro Computer, Inc.', type:'live' },
  { ticker:'HPE', name:'Hewlett Packard Enterprise', type:'live' }
];
