require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected!");

    const users = await User.find();
    console.log("Users:", users);

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit();
  }
}

run();
