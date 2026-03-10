import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ChatBot from '../components/ChatBot';

export default function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('predictionHistory') || '[]'); }
    catch { return []; }
  });

  const clearHistory = () => {
    if (window.confirm('Clear all prediction history?')) {
      localStorage.removeItem('predictionHistory');
      setHistory([]);
    }
  };

  const fmt = (val, decimals = 2) =>
    parseFloat(val).toLocaleString('en-IN', { maximumFractionDigits: decimals });

  return (
    <>
      <div className="container">
        <Header />
        <div className="main-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <h2 style={{ color: '#2E8B57', fontSize: '1.9em', display: 'flex', alignItems: 'center', gap: 12 }}>
              <i className="fas fa-history"></i>Prediction History
            </h2>
            <div style={{ display: 'flex', gap: 14 }}>
              <button className="action-btn btn-home" onClick={() => navigate('/')}>
                <i className="fas fa-arrow-left"></i>Back
              </button>
              {history.length > 0 && (
                <button
                  className="action-btn"
                  style={{ background: 'linear-gradient(135deg,#c0392b,#e74c3c)', color: '#fff', boxShadow: '0 4px 15px rgba(192,57,43,.35)' }}
                  onClick={clearHistory}
                >
                  <i className="fas fa-trash-alt"></i>Clear All
                </button>
              )}
            </div>
          </div>

          {/* Stats */}
          {history.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 18, marginBottom: 30 }}>
              {[
                { icon: 'fas fa-chart-bar', label: 'Total Predictions', value: history.length, color: '#2E8B57' },
                { icon: 'fas fa-leaf',      label: 'Unique Crops',       value: [...new Set(history.map(h => h.crop))].length, color: '#3CB371' },
                { icon: 'fas fa-map-marker-alt', label: 'Districts',    value: [...new Set(history.map(h => h.district))].length, color: '#1565C0' },
              ].map(s => (
                <div key={s.label} style={{ background: '#F8FFF8', borderRadius: 14, padding: '20px 18px', textAlign: 'center', boxShadow: '0 4px 14px rgba(0,0,0,.07)', border: `2px solid ${s.color}20` }}>
                  <i className={s.icon} style={{ color: s.color, fontSize: '1.6em', marginBottom: 8, display: 'block' }}></i>
                  <div style={{ fontSize: '1.9em', fontWeight: 700, color: s.color }}>{s.value}</div>
                  <div style={{ color: '#666', fontSize: '.9em' }}>{s.label}</div>
                </div>
              ))}
            </div>
          )}

          {history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#aaa' }}>
              <i className="fas fa-inbox" style={{ fontSize: '3.5em', display: 'block', marginBottom: 16 }}></i>
              <p style={{ fontSize: '1.2em' }}>No predictions yet. Make your first prediction!</p>
              <button className="action-btn btn-home" style={{ marginTop: 24 }} onClick={() => navigate('/')}>
                <i className="fas fa-seedling"></i>Start Predicting
              </button>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="history-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th><i className="fas fa-map-marker-alt" style={{marginRight:6}}></i>District</th>
                    <th><i className="fas fa-leaf" style={{marginRight:6}}></i>Crop</th>
                    <th><i className="fas fa-ruler-combined" style={{marginRight:6}}></i>Area</th>
                    <th><i className="fas fa-seedling" style={{marginRight:6}}></i>Yield/ha</th>
                    <th><i className="fas fa-warehouse" style={{marginRight:6}}></i>Total Yield</th>
                    <th><i className="fas fa-calendar" style={{marginRight:6}}></i>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((h, i) => (
                    <tr key={i}>
                      <td style={{ color: '#888', fontWeight: 600 }}>{i + 1}</td>
                      <td>{h.district}</td>
                      <td><span style={{ background: '#E8F5E8', color: '#2E8B57', padding: '4px 10px', borderRadius: 20, fontWeight: 600, fontSize: '.9em' }}>{h.crop}</span></td>
                      <td>{fmt(h.area)} {h.area_unit}</td>
                      <td style={{ color: '#2E8B57', fontWeight: 700 }}>{fmt(h.yield_per_ha)} kg/ha</td>
                      <td style={{ color: '#FF6F00', fontWeight: 700 }}>{fmt(h.total_yield)} kg</td>
                      <td style={{ color: '#888', fontSize: '.9em' }}>{h.created_at ? new Date(h.created_at).toLocaleDateString('en-IN') : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
