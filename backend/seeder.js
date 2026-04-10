import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import User from './models/User.js';
import PetReport from './models/PetReport.js';
import AdoptionPet from './models/AdoptionPet.js';
import RescueCenter from './models/RescueCenter.js';
import VetClinic from './models/VetClinic.js';
import RescueTask from './models/RescueTask.js';

import { users, centers, vets, adoptions, reports } from './data/seedData.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await PetReport.deleteMany();
    await AdoptionPet.deleteMany();
    await RescueCenter.deleteMany();
    await VetClinic.deleteMany();
    await RescueTask.deleteMany();

    const createdUsers = await User.insertMany(users);
    
    const adminUser = createdUsers[0]._id;
    const centerUser = createdUsers[2]._id;
    const normalUser = createdUsers[3]._id;

    const sampleCenters = centers.map((c) => ({ ...c, owner: centerUser }));
    await RescueCenter.insertMany(sampleCenters);

    await VetClinic.insertMany(vets);

    const sampleAdoptions = adoptions.map((a) => ({ ...a, lister: centerUser }));
    await AdoptionPet.insertMany(sampleAdoptions);

    const sampleReports = reports.map((r) => ({ ...r, reporter: normalUser }));
    await PetReport.insertMany(sampleReports);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await PetReport.deleteMany();
    await AdoptionPet.deleteMany();
    await RescueCenter.deleteMany();
    await VetClinic.deleteMany();
    await RescueTask.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
