import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';

import router from './routes/adminRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000

app.get('/', (req: Request, res: Response) => {
  res.send('Hello, World!');
})

app.use('/api', router);

app.get('/api', (req: Request, res: Response) => {
  res.json({ message: 'Hello from the API!' });
})


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})






