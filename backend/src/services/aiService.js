const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});


const analyzeTicketWithGemini = async ({
  ticket,
  knowledgeArticles
}) => {

  const knowledgeContext =
    knowledgeArticles.length > 0
      ? knowledgeArticles
          .map((article, index) => {
            return `
KNOWLEDGE ARTICLE ${index + 1}

Title:
${article.title}

Category:
${article.category}

Content:
${article.content}

Tags:
${article.tags.join(", ")}
`;
          })
          .join("\n----------------------\n")
      : "No relevant knowledge articles were found.";


  const prompt = `
You are an AI assistant for an IT technical support service desk.

Your task is to analyze a support incident and provide useful,
practical assistance to the support engineer.

IMPORTANT RULES:

1. Analyze the ticket carefully.
2. Use the supplied knowledge articles when relevant.
3. Do not invent technical facts that are not supported by
   the ticket or knowledge articles.
4. Clearly state when there is insufficient information.
5. Recommend practical troubleshooting steps.
6. Determine an appropriate category and priority.
7. Explain possible causes.
8. Determine whether escalation is required.
9. Return ONLY valid JSON.
10. Do not wrap the JSON in markdown code fences.

SUPPORT TICKET

Ticket ID:
${ticket._id}

Title:
${ticket.title}

Description:
${ticket.description}

Current Category:
${ticket.category}

Current Priority:
${ticket.priority}

Current Status:
${ticket.status}

Reporter:
${ticket.reporter}


RELEVANT KNOWLEDGE BASE ARTICLES

${knowledgeContext}


Return JSON using EXACTLY this structure:

{
  "summary": "Short summary of the incident",
  "category": "Best matching support category",
  "priority": "P1, P2, P3 or P4",
  "impact": "Single User, Multiple Users, Department or Organization",
  "possibleCauses": [
    "Possible cause 1",
    "Possible cause 2"
  ],
  "troubleshootingSteps": [
    "Step 1",
    "Step 2",
    "Step 3"
  ],
  "recommendedAction": "Recommended next action for the support engineer",
  "escalationRequired": false,
  "escalationReason": "Reason if escalation is required, otherwise empty string",
  "confidence": 0.0
}
`;


  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config: {
      temperature: 0.2
    }
  });


  const text = response.text.trim();


  // Remove accidental markdown fences
  const cleanedText = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();


  let analysis;

  try {

    analysis = JSON.parse(cleanedText);

  } catch (error) {

    console.error(
      "Gemini returned invalid JSON:"
    );

    console.error(text);

    throw new Error(
      "Gemini returned an invalid AI response."
    );
  }


  return analysis;
};


module.exports = {
  analyzeTicketWithGemini
};