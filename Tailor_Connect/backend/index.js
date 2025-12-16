import express from 'express';
import {UserSignupRoute} from './routes/UserRoutes.js';
import cors from 'cors';
import dotenv from 'dotenv';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use('/api/users', userRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
