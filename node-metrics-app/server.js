const express = require('express');
const client = require('prom-client');
const os = require('os');
const app = express();

// collect default metrics including process and OS metrics
client.collectDefaultMetrics({ timeout: 5000 });

// custom http requests counter
const httpRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests'
});

app.use((req, res, next) => {
  httpRequests.inc();
  next();
});

app.get('/', (req, res) => {
  res.send('Hello from Node Metrics App');
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Node metrics app listening on ${PORT}`));
