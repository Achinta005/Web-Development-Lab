const mongoose = require('mongoose');

const connectDatabase = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MONGODB Connected : ${connection.connection.host}`);
  } catch (error) {
    console.error(`Database error: `, error);
    process.exit(1);
  }
};

module.exports = connectDatabase;
