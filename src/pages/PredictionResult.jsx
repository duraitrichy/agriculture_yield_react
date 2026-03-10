import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/Header';
import ChatBot from '../components/ChatBot';

// ─── Insight cards ───────────────────────────────────────────────────────────
const INSIGHTS = [
  { icon: 'fas fa-tint',       title: 'Irrigation Advice', key: 'irrigation' },
  { icon: 'fas fa-sun',        title: 'Sunlight & Climate', key: 'climate'   },
  { icon: 'fas fa-seedling',   title: 'Soil Management',   key: 'soil'       },
  { icon: 'fas fa-shield-alt', title: 'Pest Management',   key: 'pest'       },
];

const INSIGHT_TEXT = {
  Rice: {
    irrigation: 'Maintain 5-10 cm standing water during growth. Use flood irrigation for best results.',
    climate:    'Requires 25-35°C. High humidity and adequate sunlight boost grain size.',
    soil:       'Clay soils retain water best. Maintain pH 5.5-7.0. Add organic matter before planting.',
    pest:       'Watch for stem borers and leaf blast. Apply neem-based pesticides preventively.',
  },
  'Sugar Cane': {
    irrigation: 'Drip irrigation saves 30-40% water. Irrigate every 7-10 days in dry season.',
    climate:    'Tropical warmth (24-38°C) with 1500-2500 mm rainfall. Frost-free zones preferred.',
    soil:       'Deep, well-drained loam soils. pH 6.0-8.0. Avoid waterlogged conditions.',
    pest:       'Control woolly aphid and top borer. Use pheromone traps for early detection.',
  },
  Banana: {
    irrigation: 'Requires consistent moisture. Drip or furrow irrigation every 5-7 days.',
    climate:    'Warm tropical climate 20-35°C. Protect from strong winds with windbreaks.',
    soil:       'Rich, well-drained loam with pH 6.0-7.5. High potassium requirement.',
    pest:       'Monitor for banana weevil and sigatoka disease. Apply copper-based fungicides.',
  },
  'Ground Nut': {
    irrigation: 'Critical irrigation at pegging and pod-filling stages. Avoid waterlogging.',
    climate:    'Warm semi-arid climate 25-30°C. Requires well-distributed rainfall (500-750 mm).',
    soil:       'Sandy loam soils allow easy pod penetration. pH 6.0-7.5. Good calcium supply needed.',
    pest:       'Leaf miner and tikka disease are major threats. Spray chlorpyrifos preventively.',
  },
  Cotton: {
    irrigation: 'Drip irrigation recommended. Critical stages: flowering and boll development.',
    climate:    'Hot dry climate 21-30°C. Requires 500-1500 mm rainfall, frost-free 180+ days.',
    soil:       'Black cotton soil (vertisols) is ideal. pH 6.0-8.5. Deep ploughing improves yield.',
    pest:       'Bollworm and whitefly are primary threats. Use Bt cotton and IPM strategies.',
  },
  'Sun Flower': {
    irrigation: 'Moderate irrigation. Critical periods: germination, flowering, seed filling.',
    climate:    'Adaptable 18-35°C. Drought-tolerant once established. Full sunlight essential.',
    soil:       'Well-drained loam to sandy loam. pH 6.0-8.0. Avoid saline/waterlogged soils.',
    pest:       'Sunflower moth and alternaria leaf blight. Seed treatment with fungicides recommended.',
  },
};

// ─── Rich plant information ───────────────────────────────────────────────────
const PLANT_INFO = {
  Rice: {
    emoji: '🌾', color: '#2E8B57', bg: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)',
    scientificName: 'Oryza sativa',
    family: 'Poaceae (Grass family)',
    origin: 'Southeast Asia – cultivated for 7,000+ years',
    growthDuration: '90–150 days (3–5 months)',
    idealConditions: 'Temp: 25–35°C · Rainfall: 1000–2000 mm · pH: 5.5–7.0',
    marketPrice: '₹1,800–2,200 / quintal (MSP)',
    nutrition: 'Rich in carbohydrates (78 g/100 g), low in fat. Primary energy source.',
    funFact: 'Rice feeds over 3.5 billion people worldwide — more than any other crop.',
    stages: [
      { name: 'Germination',  days: '0–7 days',    icon: 'fas fa-seedling'  },
      { name: 'Vegetative',   days: '7–60 days',   icon: 'fas fa-leaf'      },
      { name: 'Reproductive', days: '60–80 days',  icon: 'fas fa-spa'       },
      { name: 'Ripening',     days: '80–130 days', icon: 'fas fa-sun'       },
    ],
    tips: [
      'Transplant 25-day-old seedlings for best yield',
      'Apply basal dose of NPK before transplanting',
      'Drain field 10 days before harvest for easy harvesting',
      'Use SRI (System of Rice Intensification) to save 20–30% water',
    ],
  },
  'Sugar Cane': {
    emoji: '🎋', color: '#F39C12', bg: 'linear-gradient(135deg,#fff3e0,#ffe0b2)',
    scientificName: 'Saccharum officinarum',
    family: 'Poaceae (Grass family)',
    origin: 'New Guinea and South Asia – 8,000+ year history',
    growthDuration: '12–18 months',
    idealConditions: 'Temp: 24–38°C · Rainfall: 1500–2500 mm · pH: 6.0–8.0',
    marketPrice: '₹3,000–3,500 / tonne (SAP)',
    nutrition: 'High in sucrose (12–16%). Used for sugar, jaggery, ethanol, and molasses.',
    funFact: 'India is the world\'s second largest sugar cane producer after Brazil.',
    stages: [
      { name: 'Germination',  days: '0–30 days',   icon: 'fas fa-seedling' },
      { name: 'Tillering',    days: '30–120 days', icon: 'fas fa-leaf'     },
      { name: 'Grand Growth', days: '4–9 months',  icon: 'fas fa-arrow-up' },
      { name: 'Maturation',   days: '10–14 months',icon: 'fas fa-star'     },
    ],
    tips: [
      'Plant setts with 3 buds at 4–5 cm depth',
      'Ratoon cropping for 2–3 subsequent harvests from same root',
      'Trash mulching conserves soil moisture and suppresses weeds',
      'Harvest at 12% sucrose content for maximum sugar recovery',
    ],
  },
  Banana: {
    emoji: '🍌', color: '#F1C40F', bg: 'linear-gradient(135deg,#fffde7,#fff9c4)',
    scientificName: 'Musa acuminata / Musa balbisiana',
    family: 'Musaceae',
    origin: 'Southeast Asia and Papua New Guinea',
    growthDuration: '9–12 months for first crop; perennial thereafter',
    idealConditions: 'Temp: 20–35°C · Rainfall: 1200–2200 mm · pH: 6.0–7.5',
    marketPrice: '₹1,200–1,800 / quintal',
    nutrition: 'Rich in potassium (358 mg/100 g), Vitamin B6, and dietary fibre.',
    funFact: 'Banana is technically a berry. India produces 29% of world banana output.',
    stages: [
      { name: 'Establishment', days: '0–3 months',  icon: 'fas fa-seedling' },
      { name: 'Vegetative',    days: '3–6 months',  icon: 'fas fa-leaf'     },
      { name: 'Flowering',     days: '6–9 months',  icon: 'fas fa-spa'      },
      { name: 'Bunch Dev.',    days: '9–12 months', icon: 'fas fa-apple-alt'},
    ],
    tips: [
      'Plant suckers 1.5 m × 1.5 m apart for optimal light interception',
      'Bunch cover with blue polythene bags reduces sunburn and pests',
      'Remove unnecessary suckers to concentrate nutrients',
      'Prop the plant with bamboo poles when bunch forms',
    ],
  },
  'Ground Nut': {
    emoji: '🥜', color: '#9B59B6', bg: 'linear-gradient(135deg,#f3e5f5,#e1bee7)',
    scientificName: 'Arachis hypogaea',
    family: 'Fabaceae (Legume family)',
    origin: 'South America (Bolivia/Peru) – 7,600 year history',
    growthDuration: '90–150 days (3–5 months)',
    idealConditions: 'Temp: 25–30°C · Rainfall: 500–750 mm · pH: 6.0–7.5',
    marketPrice: '₹5,000–6,000 / quintal (MSP)',
    nutrition: 'High protein (26 g/100 g), healthy fats, niacin, and magnesium. Called "poor man\'s protein".',
    funFact: 'Groundnut pods develop underground after flowers shed — the only crop that flowers above ground but fruits below.',
    stages: [
      { name: 'Germination', days: '0–10 days',   icon: 'fas fa-seedling' },
      { name: 'Vegetative',  days: '10–30 days',  icon: 'fas fa-leaf'     },
      { name: 'Flowering',   days: '30–60 days',  icon: 'fas fa-spa'      },
      { name: 'Pod Fill',    days: '60–120 days', icon: 'fas fa-circle'   },
    ],
    tips: [
      'Ensure calcium availability at pod development stage',
      'Light, sandy loam soil makes pod harvest easier',
      'Inoculate seeds with Rhizobium for nitrogen fixation',
      'Harvest when 70–75% pods show a dark inner wall',
    ],
  },
  Cotton: {
    emoji: '🌸', color: '#3498DB', bg: 'linear-gradient(135deg,#e3f2fd,#bbdefb)',
    scientificName: 'Gossypium hirsutum / G. arboreum',
    family: 'Malvaceae',
    origin: 'Multiple independent origins – India, Mexico, Peru',
    growthDuration: '150–180 days (5–6 months)',
    idealConditions: 'Temp: 21–35°C · Rainfall: 500–1500 mm · pH: 6.0–8.5',
    marketPrice: '₹5,500–6,500 / quintal (MSP)',
    nutrition: 'Seed oil (cottonseed oil) is edible; lint used for textiles. High cellulose content.',
    funFact: 'Cotton fibre is pure cellulose. One bale of cotton (480 lbs) contains 215 pairs of jeans.',
    stages: [
      { name: 'Germination', days: '0–10 days',    icon: 'fas fa-seedling' },
      { name: 'Squaring',    days: '30–45 days',   icon: 'fas fa-leaf'     },
      { name: 'Flowering',   days: '45–75 days',   icon: 'fas fa-spa'      },
      { name: 'Boll Dev.',   days: '75–150 days',  icon: 'fas fa-circle'   },
    ],
    tips: [
      'Deep black cotton soil (vertisols) retains moisture for dry spells',
      'Use Bt cotton varieties to reduce bollworm pesticide use by 50%',
      'Avoid excessive nitrogen — promotes vegetative growth over bolls',
      'Pick cotton early morning to avoid fibre moisture damage',
    ],
  },
  'Sun Flower': {
    emoji: '🌻', color: '#1ABC9C', bg: 'linear-gradient(135deg,#e0f2f1,#b2dfdb)',
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae (Daisy family)',
    origin: 'North America – domesticated by Native Americans 3,000 years ago',
    growthDuration: '80–120 days (3–4 months)',
    idealConditions: 'Temp: 18–35°C · Rainfall: 500–1000 mm · pH: 6.0–8.0',
    marketPrice: '₹5,200–6,015 / quintal (MSP)',
    nutrition: 'Seeds contain 40–50% oil, rich in Vitamin E and linoleic acid (omega-6).',
    funFact: 'Sunflowers track the sun (heliotropism) only during early growth; mature plants face east permanently.',
    stages: [
      { name: 'Germination', days: '0–10 days',  icon: 'fas fa-seedling' },
      { name: 'Vegetative',  days: '10–35 days', icon: 'fas fa-leaf'     },
      { name: 'Bud Stage',   days: '35–60 days', icon: 'fas fa-spa'      },
      { name: 'Seed Fill',   days: '60–110 days',icon: 'fas fa-sun'      },
    ],
    tips: [
      'Space plants 60 cm × 30 cm to allow maximum sunlight interception',
      'Sunflower is drought-tolerant; reduce irrigation after 70 days',
      'Harvest when back of head turns yellow-brown and seeds are plump',
      'Intercrop with legumes to improve soil nitrogen and income',
    ],
  },
};

// ─── Suitable crops scorer ───────────────────────────────────────────────────
const CROP_REQUIREMENTS = {
  Rice:         { rainfall: [800, 2200], temp: [22, 36], ph: [5.5, 7.0], n: [150, 400], p: [30, 90],  k: [100, 350] },
  'Sugar Cane': { rainfall: [900, 3000], temp: [22, 40], ph: [5.5, 8.5], n: [200, 450], p: [40, 120], k: [150, 400] },
  Banana:       { rainfall: [900, 2500], temp: [18, 38], ph: [5.5, 7.5], n: [200, 420], p: [40, 110], k: [180, 450] },
  'Ground Nut': { rainfall: [400, 1000], temp: [22, 35], ph: [5.5, 7.5], n: [80,  300], p: [20, 80],  k: [60,  280] },
  Cotton:       { rainfall: [400, 1800], temp: [18, 38], ph: [5.5, 8.5], n: [100, 350], p: [25, 90],  k: [80,  300] },
  'Sun Flower':  { rainfall: [350, 1200], temp: [15, 38], ph: [5.5, 8.0], n: [80,  300], p: [20, 80],  k: [60,  280] },
};

function scoreCrop(crop, { rainfall, temperature: temp, soil_ph: ph, nitrogen: n, phosphorus: p, potassium: k }) {
  const r = CROP_REQUIREMENTS[crop];
  const inRange = (val, [lo, hi]) => val >= lo && val <= hi;
  const score   = (val, [lo, hi]) => {
    if (val >= lo && val <= hi) return 100;
    const dist = val < lo ? lo - val : val - hi;
    const range = hi - lo;
    return Math.max(0, Math.round(100 - (dist / range) * 120));
  };
  const pct = Math.round((
    score(rainfall, r.rainfall) +
    score(temp,     r.temp)     +
    score(ph,       r.ph)       +
    score(n,        r.n)        +
    score(p,        r.p)        +
    score(k,        r.k)
  ) / 6);
  const perfect = inRange(rainfall, r.rainfall) && inRange(temp, r.temp) &&
                  inRange(ph, r.ph) && inRange(n, r.n) && inRange(p, r.p) && inRange(k, r.k);
  return { crop, pct, perfect };
}

const CROP_COLORS = {
  Rice: '#2E8B57', 'Sugar Cane': '#F39C12', Banana: '#F1C40F',
  'Ground Nut': '#9B59B6', Cotton: '#3498DB', 'Sun Flower': '#1ABC9C',
};
const CROP_EMOJIS = {
  Rice: '🌾', 'Sugar Cane': '🎋', Banana: '🍌',
  'Ground Nut': '🥜', Cotton: '🌸', 'Sun Flower': '🌻',
};

// ─── Component ───────────────────────────────────────────────────────────────
export default function PredictionResult() {
  const location = useLocation();
  const navigate  = useNavigate();
  const result    = location.state;

  useEffect(() => { if (!result) navigate('/'); }, [result, navigate]);
  if (!result) return null;

  const insight  = INSIGHT_TEXT[result.crop] || INSIGHT_TEXT['Rice'];
  const plantInfo = PLANT_INFO[result.crop]  || PLANT_INFO['Rice'];

  const areaDisplay = parseFloat(result.area).toFixed(2) + ' ' + result.area_unit;
  const yieldHa     = parseFloat(result.yield_per_ha).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const totalYield  = parseFloat(result.total_yield).toLocaleString('en-IN',  { maximumFractionDigits: 2 });

  // Suitable crops — score all, sort descending, exclude the selected crop from top ranking
  const nums = {
    rainfall: parseFloat(result.rainfall), temperature: parseFloat(result.temperature),
    soil_ph: parseFloat(result.soil_ph), nitrogen: parseFloat(result.nitrogen),
    phosphorus: parseFloat(result.phosphorus), potassium: parseFloat(result.potassium),
  };
  const suitability = Object.keys(CROP_REQUIREMENTS)
    .map(c => scoreCrop(c, nums))
    .sort((a, b) => b.pct - a.pct);

  return (
    <>
      <div className="container">
        <Header />

        <div className="results-header">
          <h1><i className="fas fa-chart-line" style={{marginRight:12}}></i>Yield Prediction Results</h1>
          <p>AI-powered analysis for {result.crop} cultivation in {result.district}</p>
        </div>

        {/* ── Row 1: Input Summary + Yield ───────────────────── */}
        <div className="results-content">
          {/* Input Summary */}
          <div className="input-summary-card">
            <h2><i className="fas fa-clipboard-list"></i>Input Summary</h2>
            <div className="input-grid">
              <div className="input-category">
                <h3><i className="fas fa-map-marker-alt"></i>Location & Crop</h3>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-map-marker-alt"></i>District</span>
                  <span className="input-value">{result.district}</span>
                </div>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-leaf"></i>Crop</span>
                  <span className="input-value">{result.crop}</span>
                </div>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-ruler-combined"></i>Area</span>
                  <span className="input-value">{areaDisplay}</span>
                </div>
              </div>
              <div className="input-category">
                <h3><i className="fas fa-cloud-sun"></i>Climate Conditions</h3>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-cloud-rain"></i>Rainfall</span>
                  <span className="input-value">{result.rainfall} mm</span>
                </div>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-thermometer-half"></i>Temperature</span>
                  <span className="input-value">{result.temperature}°C</span>
                </div>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-flask"></i>Soil pH</span>
                  <span className="input-value">{result.soil_ph}</span>
                </div>
              </div>
              <div className="input-category">
                <h3><i className="fas fa-atom"></i>Soil Nutrients (kg/ha)</h3>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-atom"></i>Nitrogen</span>
                  <span className="input-value">{result.nitrogen} kg/ha</span>
                </div>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-mountain"></i>Phosphorus</span>
                  <span className="input-value">{result.phosphorus} kg/ha</span>
                </div>
                <div className="input-item">
                  <span className="input-label"><i className="fas fa-fire"></i>Potassium</span>
                  <span className="input-value">{result.potassium} kg/ha</span>
                </div>
              </div>
            </div>
          </div>

          {/* Yield Results */}
          <div className="results-card">
            <h2><i className="fas fa-chart-bar"></i>Predicted Yield</h2>
            <div className="yield-results">
              <div className="yield-item per-hectare">
                <div className="yield-label"><i className="fas fa-tractor"></i>Yield per Hectare</div>
                <div className="yield-value">{yieldHa}</div>
                <div className="yield-unit">{result.yield_unit || 'kg'}/hectare</div>
              </div>
              <div className="yield-item total-yield">
                <div className="yield-label"><i className="fas fa-warehouse"></i>Total Expected Yield</div>
                <div className="yield-value">{totalYield}</div>
                <div className="yield-unit">{result.yield_unit || 'kg'} total</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Row 2: Agricultural Insights ───────────────────── */}
        <div className="section-pad">
          <div className="agri-insights">
            <h2><i className="fas fa-lightbulb"></i>Agricultural Insights for {result.crop}</h2>
            <div className="agri-cards">
              {INSIGHTS.map(ins => (
                <div className="agri-card" key={ins.key}>
                  <div className="agri-icon"><i className={ins.icon}></i></div>
                  <div className="agri-content">
                    <div className="agri-title">{ins.title}</div>
                    <div className="agri-desc">{insight[ins.key]}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Row 3: Three-column info + suitability ──────────── */}
        <div className="section-pad">
          <div className="three-col-grid">

            {/* BOX A — Detailed Plant Information */}
            <div className="plant-info-card" style={{ background: plantInfo.bg, borderColor: plantInfo.color }}>
              <div className="plant-info-header" style={{ background: plantInfo.color }}>
                <span className="plant-emoji">{plantInfo.emoji}</span>
                <div>
                  <h3>{result.crop}</h3>
                  <em>{plantInfo.scientificName}</em>
                </div>
              </div>
              <div className="plant-info-body">
                <div className="plant-meta-grid">
                  <div className="plant-meta-item">
                    <i className="fas fa-dna" style={{ color: plantInfo.color }}></i>
                    <span className="plant-meta-label">Family</span>
                    <span className="plant-meta-val">{plantInfo.family}</span>
                  </div>
                  <div className="plant-meta-item">
                    <i className="fas fa-globe-asia" style={{ color: plantInfo.color }}></i>
                    <span className="plant-meta-label">Origin</span>
                    <span className="plant-meta-val">{plantInfo.origin}</span>
                  </div>
                  <div className="plant-meta-item">
                    <i className="fas fa-clock" style={{ color: plantInfo.color }}></i>
                    <span className="plant-meta-label">Duration</span>
                    <span className="plant-meta-val">{plantInfo.growthDuration}</span>
                  </div>
                  <div className="plant-meta-item">
                    <i className="fas fa-thermometer-half" style={{ color: plantInfo.color }}></i>
                    <span className="plant-meta-label">Ideal Conditions</span>
                    <span className="plant-meta-val">{plantInfo.idealConditions}</span>
                  </div>
                  <div className="plant-meta-item">
                    <i className="fas fa-rupee-sign" style={{ color: plantInfo.color }}></i>
                    <span className="plant-meta-label">Market Price</span>
                    <span className="plant-meta-val">{plantInfo.marketPrice}</span>
                  </div>
                  <div className="plant-meta-item">
                    <i className="fas fa-apple-alt" style={{ color: plantInfo.color }}></i>
                    <span className="plant-meta-label">Nutrition</span>
                    <span className="plant-meta-val">{plantInfo.nutrition}</span>
                  </div>
                </div>

                <div className="plant-funfact" style={{ borderColor: plantInfo.color, background: 'rgba(255,255,255,.6)' }}>
                  <i className="fas fa-lightbulb" style={{ color: plantInfo.color }}></i>
                  <span>{plantInfo.funFact}</span>
                </div>
              </div>
            </div>

            {/* BOX B — Growth Stages + Farmer Tips */}
            <div className="plant-stages-card" style={{ borderColor: plantInfo.color }}>
              <div className="plant-stages-header" style={{ background: plantInfo.color }}>
                <i className="fas fa-project-diagram"></i>
                <h3>Growth Stages</h3>
              </div>
              <div className="growth-timeline">
                {plantInfo.stages.map((s, i) => (
                  <div className="growth-stage" key={i}>
                    <div className="stage-dot" style={{ background: plantInfo.color }}>
                      <i className={s.icon}></i>
                    </div>
                    <div className="stage-info">
                      <strong style={{ color: plantInfo.color }}>{s.name}</strong>
                      <span>{s.days}</span>
                    </div>
                    {i < plantInfo.stages.length - 1 && <div className="stage-line" style={{ background: plantInfo.color }}></div>}
                  </div>
                ))}
              </div>

              <div className="farmer-tips" style={{ borderTop: `2px solid ${plantInfo.color}22` }}>
                <h4 style={{ color: plantInfo.color }}>
                  <i className="fas fa-hat-cowboy" style={{ marginRight: 8 }}></i>Farmer Tips
                </h4>
                <ul className="tips-list">
                  {plantInfo.tips.map((tip, i) => (
                    <li key={i} style={{ borderLeftColor: plantInfo.color }}>
                      <i className="fas fa-check-circle" style={{ color: plantInfo.color }}></i>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* BOX C — Best Crops for Your Conditions */}
            <div className="suitability-card">
              <div className="suitability-header">
                <i className="fas fa-star"></i>
                <h3>Best Crops for Your Conditions</h3>
              </div>
              <p className="suitability-sub">
                Based on your rainfall ({result.rainfall} mm), temperature ({result.temperature}°C),
                soil pH ({result.soil_ph}) and NPK values
              </p>
              <div className="suitability-list">
                {suitability.map(({ crop, pct, perfect }, i) => {
                  const isSelected = crop === result.crop;
                  const col = CROP_COLORS[crop];
                  return (
                    <div key={crop} className={`suit-item${isSelected ? ' suit-selected' : ''}`}>
                      <div className="suit-rank">
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                      </div>
                      <span className="suit-emoji">{CROP_EMOJIS[crop]}</span>
                      <div className="suit-info">
                        <div className="suit-name">
                          {crop}
                          {isSelected && <span className="suit-badge">Your Choice</span>}
                          {perfect && !isSelected && <span className="suit-badge suit-perfect">Perfect</span>}
                        </div>
                        <div className="suit-bar-wrap">
                          <div className="suit-bar">
                            <div className="suit-bar-fill"
                              style={{ width: pct + '%', background: `linear-gradient(90deg, ${col}, ${col}aa)` }}>
                            </div>
                          </div>
                          <span className="suit-pct" style={{ color: col }}>{pct}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="suit-legend">
                <i className="fas fa-info-circle"></i>
                Suitability score based on rainfall, temperature, soil pH, N, P, K compatibility with each crop's optimal range.
              </div>
            </div>

          </div>
        </div>

        {/* ── Action Buttons ── */}
        <div className="action-buttons">
          <button className="action-btn btn-home" onClick={() => navigate('/')}>
            <i className="fas fa-redo-alt"></i>New Prediction
          </button>
          <button className="action-btn btn-history" onClick={() => navigate('/history')}>
            <i className="fas fa-history"></i>View History
          </button>
        </div>

        <footer className="footer">
          <p>
            <span className="footer-laptop-icon">💻</span>
            <strong>GAYATHRI S</strong> - M.E(CSE-Specialization in Networks)
          </p>
        </footer>
      </div>
      <ChatBot />
    </>
  );
}
