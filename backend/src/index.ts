import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import customerRoutes from './routes/CustomerRoute';
import { connectDB } from './config/db';

connectDB();
dotenv.config();
const app = express()
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/customers', customerRoutes)


app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`)
})