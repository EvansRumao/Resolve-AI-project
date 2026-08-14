const express = require("express");

const {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle
} = require("../controllers/knowledgeController");

const router = express.Router();


//Create
router.post("/", createArticle);


//Get all
router.get("/", getArticles);


//Get one
router.get("/:id", getArticleById);


//Update
router.put("/:id", updateArticle);


//Delete
router.delete("/:id", deleteArticle);


module.exports = router;