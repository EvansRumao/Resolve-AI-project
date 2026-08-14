const Ticket = require("../models/Ticket");

//Create a new ticket
const createTicket = async (req, res) => {
  try {
    const {
      title,
      description,
      reporter,
      priority,
      category
    } = req.body;

    //Basic validation
    if (!title || !description || !reporter) {
      return res.status(400).json({
        success: false,
        message: "Title, description and reporter are required."
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      reporter,
      priority,
      category
    });

    res.status(201).json({
      success: true,
      message: "Ticket created successfully!",
      ticket
    });
  } catch (error) {
    console.error("Create ticket error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create ticket.",
      error: error.message
    });
  }
};


//Get all tickets
const getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      tickets
    });
  } catch (error) {
    console.error("Get tickets error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets."
    });
  }
};


//Get a single ticket
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found."
      });
    }

    res.status(200).json({
      success: true,
      ticket
    });
  } catch (error) {
    console.error("Get ticket error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch ticket."
    });
  }
};


//Update ticket
const updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully!",
      ticket
    });
  } catch (error) {
    console.error("Update ticket error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update ticket.",
      error: error.message
    });
  }
};


//Delete ticket
const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket deleted successfully!"
    });
  } catch (error) {
    console.error("Delete ticket error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete ticket."
    });
  }
};


module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket
};