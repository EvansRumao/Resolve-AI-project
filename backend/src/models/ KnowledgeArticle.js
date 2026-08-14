const mongoose = require("mongoose");

const knowledgeArticleSchema = new mongoose.Schema(
  {
    //  Article title
    title: {
      type: String,
      required: [true, "Article title is required"],
      trim: true,
      maxlength: 200
    },

    //  Technical category
    category: {
      type: String,
      required: [true, "Article category is required"],
      trim: true
    },

    //  Main support information
    content: {
      type: String,
      required: [true, "Article content is required"],
      trim: true
    },

    //  Searchable keywords
    tags: {
      type: [String],
      default: []
    },

    //  Article author
    author: {
      type: String,
      default: "Support Team",
      trim: true
    },

    //  Whether article should be used by AI
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "KnowledgeArticle",
  knowledgeArticleSchema
);