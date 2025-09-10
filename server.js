const express = require("express");
const bodyParser = require("body-parser");
const connectDB = require("./database/db");
const bookRoutes = require("./routers/bookRouters");

const app = express();         // ✅ define first
app.use(express.json());       // ✅ now you can use it
app.use(bodyParser.json());

// routes
app.use("/api", bookRoutes);

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

// connect DB
connectDB();
