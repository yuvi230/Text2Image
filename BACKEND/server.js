import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/mongodb.js';
import router from './Routes/userRoutes.js';
import imageRoute from './Routes/imageRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(cors());

await connectDB();

app.use('/api/user', router);
app.use('/api/image', imageRoute);

app.get('/', (req, res) => {
   res.send("API Working");
});

app.listen(PORT, () => {
   console.log(`✅ Server is running on port ${PORT}`);
});
