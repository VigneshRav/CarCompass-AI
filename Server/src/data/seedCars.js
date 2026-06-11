import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Car from '../models/Car.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedCars = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('MONGODB_URI is not defined');
    }

    await mongoose.connect(uri);

    const seedPath = path.join(__dirname, 'cars.seed.json');
    const raw = fs.readFileSync(seedPath, 'utf-8');
    const cars = JSON.parse(raw);

    await Car.deleteMany({});
    await Car.insertMany(cars);

    console.log(`Seeded ${cars.length} cars successfully`);
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedCars();
