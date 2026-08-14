const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    //Basic ticket information
    title: {
      type: String,
      required: [true, "Ticket title is required"],
      trim: true,
      maxlength: 150
    },

    description: {
      type: String,
      required: [true, "Ticket description is required"],
      trim: true
    },

    //Ticket lifecycle
    status: {
      type: String,
      enum: [
        "OPEN",
        "ANALYZING",
        "IN_PROGRESS",
        "WAITING_FOR_USER",
        "RESOLVED",
        "CLOSED"
      ],
      default: "OPEN"
    },

    //Priority
    priority: {
      type: String,
      enum: ["P1", "P2", "P3", "P4"],
      default: "P3"
    },

    //Category
    category: {
      type: String,
      default: "Uncategorized",
      trim: true
    },

    //Person who reported the issue
    reporter: {
      type: String,
      required: [true, "Reporter is required"],
      trim: true
    },

    //Engineer/team handling the ticket
    assignedTo: {
      type: String,
      default: null,
      trim: true
    },

    assignedTeam: {
      type: String,
      default: null,
      trim: true
    },

    //AI-generated analysis
    aiAnalysis: {
      summary: {
        type: String,
        default: null
      },

      category: {
        type: String,
        default: null
      },

      priority: {
        type: String,
        default: null
      },

      impact: {
        type: String,
        default: null
      },

      possibleCauses: {
        type: [String],
        default: []
      },

      troubleshootingSteps: {
        type: [String],
        default: []
      },

      recommendedAction: {
        type: String,
        default: null
      },

      escalationRequired: {
        type: Boolean,
        default: false
      },

      confidence: {
        type: Number,
        default: null
      },

      analyzedAt: {
        type: Date,
        default: null
      }
    },

    //Knowledge articles used by AI
    knowledgeUsed: [
      {
        articleId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "KnowledgeArticle"
        },

        title: String,

        relevanceScore: Number
      }
    ],

    //Resolution information
    resolution: {
      description: {
        type: String,
        default: null
      },

      resolvedBy: {
        type: String,
        default: null
      },

      resolvedAt: {
        type: Date,
        default: null
      }
    }
  },
  {
    timestamps: true
  }
  
  
);



module.exports = mongoose.model("Ticket", ticketSchema);