import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/Header';
import ChatBot from '../components/ChatBot';

const INSIGHTS = [
  { icon: 'fas fa-tint',            title: 'Irrigation Advice',   key: 'irrigation'   },
  { icon: 'fas fa-sun',             title: 'Sunlight & Climate',  key: 'climate'      },
  { icon: 'fas fa-seedling',        title: 'Soil Management',     key: 'soil'         },
  { icon: 'fas fa-shield-alt',      title: 'Pest Management',     key: 'pest'         },
];

const INSIGHT_TEXT = {
  Rice:       { irrigation: 'Maintain 5-10 cm standing water during growth. Use flood irrigation for best results.', climate: 'Requires 25-35°C. High humidity and adequate sunlight boost grain size.', soil: 'Clay soils retain water best. Maintain pH 5.5-7.0. Add organic matter before planting.', pest: 'Watch for stem borers and leaf blast. Apply neem-based pesticides preventively.' },
  'Sugar Cane': { irrigation: 'Drip irrigation saves 30-40% water. Irrigate every 7-10 days in dry season.', climate: 'Tropical warmth (24-38°C) with 1500-2500 mm rainfall. Frost-free zones preferred.', soil: 'Deep, well-drained loam soils. pH 6.0-8.0. Avoid waterlogged conditions.', pest: 'Control woolly aphid and top borer. Use pheromone traps for early detection.' },
  Banana:     { irrigation: 'Requires consistent moisture. Drip or furrow irrigation every 5-7 days.', climate: 'Warm tropical climate 20-35°C. Protect from strong winds with windbreaks.', soil: 'Rich, well-drained loam with pH 6.0-7.5. High potassium requirement.', pest: 'Monitor for banana weevil and sigatoka disease. Apply copper-based fungicides.' },
  'Ground Nut': { irrigation: 'Critical irrigation at pegging and pod-filling stages. Avoid waterlogging.', climate: 'Warm semi-arid climate 25-30°C. Requires well-distributed rainfall (500-750 mm).', soil: 'Sandy loam soils allow easy pod penetration. pH 6.0-7.5. Good calcium supply needed.', pest: 'Leaf miner and tikka disease are major threats. Spray chlorpyrifos preventively.' },
  Cotton:     { irrigation: 'Drip irrigation recommended. Critical stages: flowering and boll development.', climate: 'Hot dry climate 21-30°C. Requires 500-1500 mm rainfall, frost-free 180+ days.', soil: 'Black cotton soil (vertisols) is ideal. pH 6.0-8.5. Deep ploughing improves yield.', pest: 'Bollworm and whitefly are primary threats. Use Bt cotton and IPM strategies.' },
  'Sun Flower': { irrigation: 'Moderate irrigation. Critical periods: germination, flowering, seed filling.', climate: 'Adaptable 18-35°C. Drought-tolerant once established. Full sunlight essential.', soil: 'Well-drained loam to sandy loam. pH 6.0-8.0. Avoid saline/waterlogged soils.', pest: 'Sunflower moth and alternaria leaf blight. Seed treatment with fungicides recommended.' },
};

export default function PredictionResult() {
  const location = useLocation();
  const navigate  = useNavigate();
  const result    = location.state;

  useEffect(() => { if (!result) navigate('/'); }, [result, navigate]);
  if (!result) return null;

  const insight = INSIGHT_TEXT[result.crop] || INSIGHT_TEXT['Rice'];

  const areaDisplay = parseFloat(result.area).toFixed(2) + ' ' + result.area_unit;
  const yieldHa     = parseFloat(result.yield_per_ha).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const totalYield  = parseFloat(result.total_yield).toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <>
      <div className="container">
        <Header />

        <div className="results-header">
          <h1><i className="fas fa-chart-line" style={{marginRight:12}}></i>Yield Prediction Results</h1>
          <p>AI-powered analysis for {result.crop} cultivation in {result.district}</p>
        </div>

        <div className="results-content">
          {/* ── Input Summary ── */}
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

          {/* ── Yield Results ── */}
          <div className="results-card">
            <h2><i className="fas fa-chart-bar"></i>Predicted Yield</h2>
            <div className="yield-results">
              <div className="yield-item per-hectare">
                <div className="yield-label"><i className="fas fa-tractor"></i>Yield per Hectare</div>
                <div className="yield-value">{yieldHa}</div>
                <div className="yield-unit">{result.yield_unit || 'kg/hectare'}</div>
              </div>
              <div className="yield-item total-yield">
                <div className="yield-label"><i className="fas fa-warehouse"></i>Total Expected Yield</div>
                <div className="yield-value">{totalYield}</div>
                <div className="yield-unit">{result.yield_unit || 'kg'} total</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Agricultural Insights ── */}
        <div style={{ padding: '0 40px 20px' }}>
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
