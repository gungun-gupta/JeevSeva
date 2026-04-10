import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import petReportRoutes from './routes/petReportRoutes.js';
import adoptionPetRoutes from './routes/adoptionPetRoutes.js';
import rescueCenterRoutes from './routes/rescueCenterRoutes.js';
import vetClinicRoutes from './routes/vetClinicRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import rescueTaskRoutes from './routes/rescueTaskRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});
app.set('socketio', io);

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/reports', petReportRoutes);
app.use('/api/adoptions', adoptionPetRoutes);
app.use('/api/centers', rescueCenterRoutes);
app.use('/api/vets', vetClinicRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tasks', rescueTaskRoutes);
app.use('/api/ai', aiRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('PetPal API is running...');
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, async () => {
  await connectDB();
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
