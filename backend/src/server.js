const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB=require("./config/db")
const ticketRoutes = require("./routes/ticketRoutes");
const knowledgeRoutes = require("./routes/knowledgeRoutes");
const aiRoutes = require("./routes/aiRoutes");

// Load environment variables
dotenv.config();

//Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/tickets", ticketRoutes);
app.use("/api/knowledge", knowledgeRoutes);
app.use("/api", aiRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ResolveAI Service Desk API is running!"
  });
});

//Start server
 const PORT = process.env.PORT || 5000;

app.listen( PORT || "0.0.0.0",() => {
  console.log(`ResolveAI backend running on http://localhost:${PORT}`);
});
