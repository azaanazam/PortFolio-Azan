const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Humne .net/ ke baad exact aapke database ka naam 'portfolioDB' daal diya hai
    const hardcodedURI = "mongodb://azan:azan12345@ac-eovtg2s-shard-00-00.gklita0.mongodb.net:27017,ac-eovtg2s-shard-00-01.gklita0.mongodb.net:27017,ac-eovtg2s-shard-00-02.gklita0.mongodb.net:27017/portfolioDB?ssl=true&replicaSet=atlas-amkf1e-shard-0&authSource=admin&appName=Cluster0";

    console.log("Database se connect karne ki koshish ho rahi hai...");
    
    const conn = await mongoose.connect(hardcodedURI);
    
    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;