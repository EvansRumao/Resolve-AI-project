const express = require("express");

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket
} = require("../controllers/ticketController");

const router = express.Router();

//Create ticket
router.post("/", createTicket);

//Get all tickets
router.get("/", getTickets);

//Get one ticket
router.get("/:id", getTicketById);

//Update ticket
router.put("/:id", updateTicket);

//Delete ticket
router.delete("/:id", deleteTicket);

module.exports = router;