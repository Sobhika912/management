const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://Sobhi:Zb6w4esKaPgo4hvG@cluster0.lrsanfl.mongodb.net/LibraryDB?retryWrites=true&w=majority&appName=Cluster0", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB Atlas Connected");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1); // stop app if DB connection fails
  }
};

module.exports = connectDB;
