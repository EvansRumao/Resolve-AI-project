const express = require("express");

const {
  analyzeTicket
} = require("../controllers/aiController");

const router = express.Router();


// 🤖 Analyze ticket
router.post(
  "/tickets/:id/analyze",
  analyzeTicket
);


module.exports = router;