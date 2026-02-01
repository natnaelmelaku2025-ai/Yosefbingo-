
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'YosefBingo backend running' }));

app.post('/deposit-request', (req, res) => {
  res.json({ ok: true, message: 'Deposit request pending admin approval' });
});

app.post('/withdraw-request', (req, res) => {
  res.json({ ok: true, message: 'Withdraw request pending admin approval' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on port', PORT));
