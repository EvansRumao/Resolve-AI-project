const KnowledgeArticle=require("/Users/evansrumao/Desktop/resolve-ai/backend/src/models/ KnowledgeArticle.js");

//Create article
const createArticle = async (req, res) => {
  try {
    const {
      title,
      category,
      content,
      tags,
      author
    } = req.body;

    if (!title || !category || !content) {
      return res.status(400).json({
        success: false,
        message:
          "Title, category and content are required."
      });
    }

    const article = await KnowledgeArticle.create({
      title,
      category,
      content,
      tags: tags || [],
      author: author || "Support Team"
    });

    res.status(201).json({
      success: true,
      message: "📚 Knowledge article created successfully!",
      article
    });

  } catch (error) {

    console.error(
      "Create knowledge article error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to create knowledge article.",
      error: error.message
    });
  }
};


//Get all articles
const getArticles = async (req, res) => {
  try {

    const articles = await KnowledgeArticle
      .find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: articles.length,
      articles
    });

  } catch (error) {

    console.error(
      "Get knowledge articles error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch knowledge articles."
    });
  }
};


//Get single article
const getArticleById = async (req, res) => {
  try {

    const article =
      await KnowledgeArticle.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Knowledge article not found."
      });
    }

    res.status(200).json({
      success: true,
      article
    });

  } catch (error) {

    console.error(
      " Get knowledge article error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch knowledge article."
    });
  }
};


//  Update article
const updateArticle = async (req, res) => {
  try {

    const article =
      await KnowledgeArticle.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Knowledge article not found."
      });
    }

    res.status(200).json({
      success: true,
      message: " Knowledge article updated successfully!",
      article
    });

  } catch (error) {

    console.error(
      "Update knowledge article error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to update knowledge article.",
      error: error.message
    });
  }
};


//Delete article
const deleteArticle = async (req, res) => {
  try {

    const article =
      await KnowledgeArticle.findByIdAndDelete(
        req.params.id
      );

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Knowledge article not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Knowledge article deleted successfully!"
    });

  } catch (error) {

    console.error(
      "Delete knowledge article error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to delete knowledge article."
    });
  }
};


module.exports = {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle
};