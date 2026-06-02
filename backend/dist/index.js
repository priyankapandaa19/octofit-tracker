import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
const app = express();
const port = Number(process.env.PORT ?? 8000);
const mongoUri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/octofit';
app.use(cors());
app.use(express.json());
app.get('/', (_req, res) => {
    res.json({ message: 'OctoFit Tracker backend is running.' });
});
app.listen(port, async () => {
    console.log(`Backend listening on http://localhost:${port}`);
    try {
        await mongoose.connect(mongoUri, { dbName: 'octofit' });
        console.log(`Connected to MongoDB at ${mongoUri}`);
    }
    catch (error) {
        console.error('MongoDB connection error:', error);
    }
});
