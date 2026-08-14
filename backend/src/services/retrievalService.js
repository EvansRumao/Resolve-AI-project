const KnowledgeArticle = require("/Users/evansrumao/Desktop/resolve-ai/backend/src/models/ KnowledgeArticle.js");


// 🔎 Normalize text
function normalizeText(text = "") {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}


// 🔎 Convert text into useful words
function tokenize(text = "") {
  return normalizeText(text)
    .split(" ")
    .filter((word) => word.length > 2);
}


// 🧠 Calculate relevance between ticket and article
function calculateRelevance(ticket, article) {

  const ticketText = normalizeText(
    `${ticket.title} ${ticket.description} ${ticket.category}`
  );

  const ticketWords = new Set(
    tokenize(ticketText)
  );


  const articleTitleWords = tokenize(
    article.title
  );

  const articleContentWords = tokenize(
    article.content
  );

  const articleTagWords = article.tags
    .flatMap((tag) => tokenize(tag));


  let score = 0;


  // 🏷️ Tag matches are highly valuable
  articleTagWords.forEach((word) => {

    if (ticketWords.has(word)) {
      score += 5;
    }

  });


  // 📄 Title matches
  articleTitleWords.forEach((word) => {

    if (ticketWords.has(word)) {
      score += 4;
    }

  });


  // 📝 Content matches
  articleContentWords.forEach((word) => {

    if (ticketWords.has(word)) {
      score += 1;
    }

  });


  // 🏷️ Category match
  if (
    normalizeText(ticket.category) ===
    normalizeText(article.category)
  ) {
    score += 5;
  }


  return score;
}


// 📚 Retrieve relevant knowledge
const retrieveRelevantKnowledge = async (
  ticket,
  limit = 3
) => {

  const articles =
    await KnowledgeArticle.find({
      isActive: true
    });


  const rankedArticles = articles
    .map((article) => {

      const relevanceScore =
        calculateRelevance(
          ticket,
          article
        );

      return {
        article,
        relevanceScore
      };

    })
    .filter(
      (item) => item.relevanceScore > 0
    )
    .sort(
      (a, b) =>
        b.relevanceScore -
        a.relevanceScore
    )
    .slice(0, limit);


  return rankedArticles;
};


module.exports = {
  retrieveRelevantKnowledge
};