import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import ChatBot from '../components/ChatBot';
import LoadingOverlay from '../components/LoadingOverlay';

const SAMPLES = {
  1: { district: 'Thanjavur',        crop: 'Rice',        area: '2.0',  area_unit: 'hectares', rainfall: '950',  temperature: '28.5', soil_ph: '6.8', nitrogen: '280', phosphorus: '60', potassium: '220', desc: 'Ideal Rice cultivation in Thanjavur delta region' },
  2: { district: 'Coimbatore',       crop: 'Sugar Cane',  area: '5.0',  area_unit: 'acres',    rainfall: '850',  temperature: '30.0', soil_ph: '7.2', nitrogen: '320', phosphorus: '80', potassium: '280', desc: 'Sugar Cane in Coimbatore red loam soil' },
  3: { district: 'Tiruchirappalli',  crop: 'Banana',      area: '1.5',  area_unit: 'hectares', rainfall: '920',  temperature: '29.0', soil_ph: '6.5', nitrogen: '300', phosphorus: '70', potassium: '300', desc: 'Banana cultivation in Tiruchirappalli alluvial soil' },
  4: { district: 'Vellore',          crop: 'Ground Nut',  area: '3.0',  area_unit: 'acres',    rainfall: '780',  temperature: '31.0', soil_ph: '6.2', nitrogen: '200', phosphorus: '45', potassium: '160', desc: 'Ground Nut in Vellore sandy loam conditions' },
  5: { district: 'Salem',            crop: 'Cotton',      area: '4.0',  area_unit: 'hectares', rainfall: '700',  temperature: '32.0', soil_ph: '7.5', nitrogen: '240', phosphorus: '55', potassium: '190', desc: 'Cotton in Salem black cotton soil' },
  6: { district: 'Madurai',          crop: 'Sun Flower',  area: '2.5',  area_unit: 'acres',    rainfall: '650',  temperature: '33.0', soil_ph: '7.0', nitrogen: '220', phosphorus: '50', potassium: '180', desc: 'Sun Flower in Madurai low-rainfall conditions' },
};

const SAMPLE_CLASSES = ['rice','sugarcane','banana','groundnut','cotton','sunflower'];
const SAMPLE_ICONS   = ['fas fa-seedling','fas fa-leaf','fas fa-apple-alt','fas fa-circle','fas fa-tshirt','fas fa-sun'];

export default function Home() {
  const navigate = useNavigate();
  const [districts, setDistricts] = useState([]);
  const [crops,     setCrops]     = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [activeSample, setActiveSample] = useState(null);

  const [form, setForm] = useState({
    district: '', crop: '',
    area: '', area_unit: 'hectares',
    rainfall: '', temperature: '', soil_ph: '',
    nitrogen: '', phosphorus: '', potassium: '',
  });

  useEffect(() => {
    axios.get('/api/districts').then(r => setDistricts(r.data)).catch(() => {});
    axios.get('/api/crops').then(r => setCrops(r.data)).catch(() => {});
  }, []);

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const fillSample = (id) => {
    const s = SAMPLES[id];
    setForm({
      district: s.district, crop: s.crop,
      area: s.area, area_unit: s.area_unit,
      rainfall: s.rainfall, temperature: s.temperature, soil_ph: s.soil_ph,
      nitrogen: s.nitrogen, phosphorus: s.phosphorus, potassium: s.potassium,
    });
    setActiveSample(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const required = ['district','crop','area','rainfall','temperature','soil_ph','nitrogen','phosphorus','potassium'];
    for (const f of required) {
      if (!form[f]) { setError(`Please fill in the ${f.replace('_', ' ')} field.`); return; }
    }
    const nums = ['area','rainfall','temperature','soil_ph','nitrogen','phosphorus','potassium'];
    for (const f of nums) {
      if (isNaN(parseFloat(form[f])) || parseFloat(form[f]) < 0) {
        setError(`Invalid value for ${f.replace('_', ' ')}.`); return;
      }
    }

    setLoading(true);
    const minDelay = new Promise(resolve => setTimeout(resolve, 6000));
    try {
      const apiCall = axios.post('/api/predict', { ...form });
      const [, response] = await Promise.all([minDelay, apiCall]);
      const result = response.data;
      // Save to localStorage history
      try {
        const history = JSON.parse(localStorage.getItem('predictionHistory') || '[]');
        history.unshift(result);
        if (history.length > 50) history.splice(50);
        localStorage.setItem('predictionHistory', JSON.stringify(history));
      } catch {}
      navigate('/result', { state: result });
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.error || 'Prediction failed. Please try again.');
    }
  };

  return (
    <>
      <LoadingOverlay active={loading} />
      <div className="container">
        <Header />
        <div className="main-content">
          <form className="prediction-form" onSubmit={handleSubmit}>
            {error && <div className="error-box"><i className="fas fa-exclamation-circle" style={{marginRight:8}}></i>{error}</div>}

            {/* Row 1 */}
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-map-marker-alt"></i>District</label>
                <select value={form.district} onChange={set('district')}>
                  <option value="">-- Select District --</option>
                  {districts.map(d => <option key={d.id} value={d.district_name}>{d.district_name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label><i className="fas fa-leaf"></i>Crop Type</label>
                <select value={form.crop} onChange={set('crop')}>
                  <option value="">-- Select Crop --</option>
                  {crops.map(c => <option key={c.id} value={c.crop_name}>{c.crop_name}</option>)}
                </select>
              </div>
            </div>

            {/* Area */}
            <div className="form-group">
              <label><i className="fas fa-ruler-combined"></i>Farm Area</label>
              <div className="area-input-group">
                <input type="number" placeholder="Enter area (e.g. 2.5)" step="0.01" min="0" value={form.area} onChange={set('area')} />
                <select value={form.area_unit} onChange={set('area_unit')}>
                  <option value="hectares">Hectares</option>
                  <option value="acres">Acres</option>
                </select>
              </div>
            </div>

            {/* Row 2 */}
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-cloud-rain"></i>Annual Rainfall (mm)</label>
                <input type="number" placeholder="e.g. 950" min="0" max="5000" step="0.1" value={form.rainfall} onChange={set('rainfall')} />
                <span className="range-info">Typical range: 400–3000 mm</span>
              </div>
              <div className="form-group">
                <label><i className="fas fa-thermometer-half"></i>Average Temperature (°C)</label>
                <input type="number" placeholder="e.g. 28.5" min="0" max="50" step="0.1" value={form.temperature} onChange={set('temperature')} />
                <span className="range-info">Typical range: 15–45°C</span>
              </div>
            </div>

            {/* Soil pH */}
            <div className="form-group">
              <label><i className="fas fa-flask"></i>Soil pH Level</label>
              <input type="number" placeholder="e.g. 6.5" min="0" max="14" step="0.1" value={form.soil_ph} onChange={set('soil_ph')} />
              <span className="range-info">Scale 0–14 (neutral = 7.0)</span>
            </div>

            {/* Row 3 — NPK */}
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-atom"></i>Nitrogen (kg/ha)</label>
                <input type="number" placeholder="e.g. 280" min="0" max="1000" step="1" value={form.nitrogen} onChange={set('nitrogen')} />
                <span className="range-info">Typical range: 50–500 kg/ha</span>
              </div>
              <div className="form-group">
                <label><i className="fas fa-mountain"></i>Phosphorus (kg/ha)</label>
                <input type="number" placeholder="e.g. 60" min="0" max="500" step="1" value={form.phosphorus} onChange={set('phosphorus')} />
                <span className="range-info">Typical range: 10–200 kg/ha</span>
              </div>
            </div>
            <div className="form-group">
              <label><i className="fas fa-fire"></i>Potassium (kg/ha)</label>
              <input type="number" placeholder="e.g. 220" min="0" max="1000" step="1" value={form.potassium} onChange={set('potassium')} />
              <span className="range-info">Typical range: 50–400 kg/ha</span>
            </div>

            <button type="submit" className="btn-predict" disabled={loading}>
              <i className="fas fa-chart-bar"></i>
              {loading ? 'Predicting...' : 'Predict Crop Yield'}
            </button>
          </form>

          {/* Sample Data */}
          <div className="sample-data">
            <h3><i className="fas fa-database"></i>Quick Sample Data</h3>
            <p>Try pre-filled examples for different crops and regions of Tamil Nadu</p>
            <div className="sample-buttons">
              {[1,2,3,4,5,6].map(id => (
                <button
                  key={id}
                  className={`sample-btn sample-${SAMPLE_CLASSES[id-1]}`}
                  onClick={() => fillSample(id)}
                >
                  <i className={SAMPLE_ICONS[id-1]}></i>
                  <div className="sample-text">
                    <strong>Sample {id}: {SAMPLES[id].crop}</strong>
                    <span>{SAMPLES[id].district}</span>
                  </div>
                </button>
              ))}
            </div>
            {activeSample && (
              <div className="sample-info active">
                <strong><i className="fas fa-info-circle" style={{marginRight:8,color:'#2E8B57'}}></i>{SAMPLES[activeSample].desc}</strong>
                <br/><br/>
                District: <strong>{SAMPLES[activeSample].district}</strong> &nbsp;|&nbsp;
                Crop: <strong>{SAMPLES[activeSample].crop}</strong> &nbsp;|&nbsp;
                Area: <strong>{SAMPLES[activeSample].area} {SAMPLES[activeSample].area_unit}</strong>
              </div>
            )}
          </div>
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
