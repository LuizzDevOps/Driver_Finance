import express from 'express';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'driver-finance-api' });
});

const port = Number(process.env.PORT ?? 3333);
app.listen(port, () => {
  console.log(`Driver Finance API listening on port ${port}`);
});
