const express = require('express');
const logger = require('./middleware/logger');
const {
  bulunamadiHandler,
  hataYakalayici
} = require('./middleware/hataYakalayici');
const kayitlarRouter = require('./routes/kayitlar');

const app = express();

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.status(200).json({
    basarili: true,
    mesaj: 'Backend REST API çalışıyor.',
    mimari: 'Client-Server (JSON over HTTP)',
    endpoint: '/api/kayitlar'
  });
});

app.use('/api/kayitlar', kayitlarRouter);

app.use(bulunamadiHandler);
app.use(hataYakalayici);

module.exports = app;