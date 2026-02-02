import express from 'express';
import cors from 'cors';
import viajesRoutes from './routes/viajes.routes';
import dotenv from 'dotenv';
dotenv.config();



const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/viajes', viajesRoutes);


app.listen(3001, () => {
console.log('Backend en http://localhost:3001');
});