// Local development server — wraps all Vercel serverless API functions as Express routes
const express = require('express');
const app = express();
app.use(express.json());

const districts = require('./api/districts');
const crops     = require('./api/crops');
const predict   = require('./api/predict');
const chat      = require('./api/chat');
const history   = require('./api/history');

app.get('/api/districts', (req, res) => districts(req, res));
app.get('/api/crops',     (req, res) => crops(req, res));
app.post('/api/predict',  (req, res) => predict(req, res));
app.post('/api/chat',     (req, res) => chat(req, res));
app.get('/api/history',   (req, res) => history(req, res));
app.post('/api/history',  (req, res) => history(req, res));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`\n✅  API server running at http://localhost:${PORT}\n`)
);
