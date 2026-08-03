const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // "mongo" as a hostname will only work inside Docker later.
    // For now, running locally, we'll use localhost.
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1); // crash loudly if DB isn't reachable, rather than limping on broken
  }
};

module.exports = connectDB;