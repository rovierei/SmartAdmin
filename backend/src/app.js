const express = require('express');
const cors = require('cors');

const appointmentsRouter = require('./routes/appointmentsRoutes');
const servicesRouter = require('./routes/servicesRoutes');
const dentistsRouter = require('./routes/dentistsRoutes');
const patientsRouter = require('./routes/patientsRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/appointments', appointmentsRouter);
app.use('/api/services', servicesRouter);
app.use('/api/dentists', dentistsRouter);
app.use('/api/patients', patientsRouter);

module.exports = app;
