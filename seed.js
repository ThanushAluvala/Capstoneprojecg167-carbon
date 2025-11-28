// backend/seed.js
const mongoose = require('mongoose');
require('dotenv').config();
const Entry = require('./models/Entry');

(async ()=>{
  await mongoose.connect(process.env.MONGO_URI);
  await Entry.deleteMany({});
  await Entry.create([
    { machineId:'DUMP-042', type:'Dumper', fuelLiters:4200, runningHours:142, emissions:11.2 },
    { machineId:'EXC-018', type:'Excavator', fuelLiters:3100, runningHours:98, emissions:8.3 },
    { machineId:'DOZ-009', type:'Dozer', fuelLiters:1800, runningHours:65, emissions:4.8 },
    { machineId:'TRK-101', type:'Truck', fuelLiters:900, runningHours:30, emissions:2.0 }
  ]);
  console.log('seeded'); process.exit(0);
})();
