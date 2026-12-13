const MONGO_URI= "mongodb://anshikatrivedi867_db_user:anshika8907@ac-xgnskai-shard-00-00.7e6xh8r.mongodb.net:27017,ac-xgnskai-shard-00-01.7e6xh8r.mongodb.net:27017,ac-xgnskai-shard-00-02.7e6xh8r.mongodb.net:27017/?ssl=true&replicaSet=atlas-mungus-shard-0&authSource=admin";

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: "*" }));
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

const authRoutes = require("./routes/auth");
app.use("/api/contact", require("./routes/contact"));
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "API server is running" });
});

const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
