require('dotenv').config();
const mongoose = require("mongoose");
const DB_URL= process.env.DB_URL
const DB_NAME = process.env.DB_NAME

const connectDB = async () => {
  try {
    mongoose.connect(DB_URL+DB_NAME);
    console.log("mongodb is now connected");
  } catch (error) {
    console.log("app stopped with the error", error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.connection.close();
  console.log("mongoose db is closed");
};

module.exports = { connectDB, disconnectDB };
