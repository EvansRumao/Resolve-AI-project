const Ticket = require("../models/Ticket");
const KnowledgeArticle = require("/Users/evansrumao/Desktop/resolve-ai/backend/src/models/ KnowledgeArticle.js");

const {analyzeTicketWithGemini} = require("/Users/evansrumao/Desktop/resolve-ai/backend/src/services/aiService.js");

const {retrieveRelevantKnowledge} = require("/Users/evansrumao/Desktop/resolve-ai/backend/src/services/retrievalService.js");


const analyzeTicket = async (req, res) => {

  try {

    const { id } = req.params;


    // 🎫 Find ticket

    const ticket =
      await Ticket.findById(id);


    if (!ticket) {

      return res.status(404).json({
        success: false,
        message: "Ticket not found."
      });

    }


    // 🔎 Retrieve relevant knowledge

    const relevantKnowledge =
      await retrieveRelevantKnowledge(
        ticket,
        3
      );


    console.log(
      "📚 Retrieved knowledge:"
    );


    relevantKnowledge.forEach(
      (item) => {

        console.log(
          `→ ${item.article.title}: ${item.relevanceScore}`
        );

      }
    );


    // 📚 Extract articles for Gemini

    const knowledgeArticles =
      relevantKnowledge.map(
        (item) => item.article
      );


    // 🤖 Analyze with Gemini

    const analysis =
      await analyzeTicketWithGemini({
        ticket,
        knowledgeArticles
      });


    // 📚 Store which knowledge was used

    const knowledgeUsed =
      relevantKnowledge.map(
        (item) => ({
          articleId: item.article._id,

          title: item.article.title,

          relevanceScore:
            item.relevanceScore
        })
      );


    // 💾 Save AI analysis

    ticket.aiAnalysis = {

      summary:
        analysis.summary || "",

      category:
        analysis.category || "",

      priority:
        analysis.priority || "",

      impact:
        analysis.impact || "",

      possibleCauses:
        analysis.possibleCauses || [],

      troubleshootingSteps:
        analysis.troubleshootingSteps || [],

      recommendedAction:
        analysis.recommendedAction || "",

      escalationRequired:
        analysis.escalationRequired || false,

      escalationReason:
        analysis.escalationReason || "",

      confidence:
        analysis.confidence || 0,

      analyzedAt: new Date(),

      knowledgeUsed

    };


    // 🏷️ Update category

    if (analysis.category) {

      ticket.category =
        analysis.category;

    }


    // 🎯 Update priority

    if (analysis.priority) {

      ticket.priority =
        analysis.priority;

    }


    // 🤖 Mark ticket as analyzed

    if (ticket.status === "OPEN") {

      ticket.status = "ANALYZING";

    }


    await ticket.save();


    res.status(200).json({

      success: true,

      message:
        "🤖 Ticket analyzed successfully!",

      analysis:
        ticket.aiAnalysis,

      knowledgeUsed,

      ticket

    });


  } catch (error) {

    console.error(
      "❌ AI analysis error:",
      error
    );


    res.status(500).json({

      success: false,

      message:
        "Unable to analyze ticket with AI.",

      error: error.message

    });

  }

};


module.exports = {
  analyzeTicket
};