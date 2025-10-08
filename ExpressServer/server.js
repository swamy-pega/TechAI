import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import aiRouter from './routes/routesai.js';
import "dotenv/config";
//require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.get('/', (req, res) => {
  res.send('welcome express server World!');
});
app.use('/api/ai', aiRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});