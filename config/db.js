const mongoose = require('mongoose');

async function connectDB() {
  let uri = process.env.MONGO_URI;

  // If no MongoDB connection string is given, start a temporary
  // in-memory MongoDB so the project runs without installing MongoDB.
  // Note: data is lost when the server stops.
  if (!uri) {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mem = await MongoMemoryServer.create();
    uri = mem.getUri();
    console.log('No MONGO_URI set, using temporary in-memory database');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

module.exports = connectDB;
