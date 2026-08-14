import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  getKnowledgeArticle,
  deleteKnowledgeArticle
} from "../services/api";

function KnowledgeArticle() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [article, setArticle] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [deleting, setDeleting] = useState(false);


  useEffect(() => {
    loadArticle();
  }, [id]);


  const loadArticle = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getKnowledgeArticle(id);

      setArticle(data.article);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to load article."
      );

    } finally {

      setLoading(false);

    }
  };


  const handleDelete = async () => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmed) {
      return;
    }

    try {

      setDeleting(true);

      await deleteKnowledgeArticle(id);

      navigate("/knowledge");

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to delete article."
      );

      setDeleting(false);

    }
  };


  if (loading) {

    return (
      <div className="text-center py-20">

        <div className="text-4xl">
          📚
        </div>

        <p className="mt-3 text-slate-500">
          Loading article...
        </p>

      </div>
    );

  }


  if (error && !article) {

    return (
      <div>

        <Link
          to="/knowledge"
          className="text-blue-600 hover:underline"
        >
          ← Back to Knowledge Base
        </Link>

        <div className="mt-6 bg-red-50 border border-red-200 text-red-600 p-5 rounded-xl">
          ⚠️ {error}
        </div>

      </div>
    );

  }


  if (!article) {
    return null;
  }


  return (
    <div className="max-w-4xl mx-auto">

      {/* Back */}

      <Link
        to="/knowledge"
        className="text-blue-600 hover:underline text-sm"
      >
        ← Back to Knowledge Base
      </Link>


      {/* Header */}

      <div className="flex items-start justify-between gap-6 mt-6 mb-8">

        <div>

          <div className="text-4xl mb-4">
            📚
          </div>

          <h1 className="text-3xl font-bold">
            {article.title}
          </h1>

          <p className="text-blue-600 font-medium mt-3">
            🏷️ {article.category}
          </p>

        </div>


        <div className="flex gap-2">

          <Link
            to={`/knowledge/${article._id}/edit`}
            className="px-4 py-2 border rounded-lg hover:bg-slate-50"
          >
            ✏️ Edit
          </Link>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
          >
            {deleting
              ? "Deleting..."
              : "🗑️ Delete"}
          </button>

        </div>

      </div>


      {/* Error */}

      {error && (

        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
          ⚠️ {error}
        </div>

      )}


      {/* Article */}

      <article className="bg-white border rounded-xl p-8">

        <div className="flex items-center justify-between mb-8 pb-5 border-b">

          <div>

            <p className="text-sm text-slate-500">
              👤 Author
            </p>

            <p className="font-medium mt-1">
              {article.author}
            </p>

          </div>


          <div className="text-right">

            <p className="text-sm text-slate-500">
              📅 Last updated
            </p>

            <p className="font-medium mt-1">
              {formatDate(article.updatedAt)}
            </p>

          </div>

        </div>


        <div>

          <h2 className="text-lg font-semibold mb-4">
            📝 Troubleshooting Guide
          </h2>

          <div className="text-slate-700 leading-8 whitespace-pre-wrap">
            {article.content}
          </div>

        </div>


        {/* Tags */}

        <div className="mt-10 pt-6 border-t">

          <h3 className="font-semibold mb-3">
            🔎 Search Tags
          </h3>

          <div className="flex flex-wrap gap-2">

            {article.tags.map((tag) => (

              <span
                key={tag}
                className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>

            ))}

          </div>

        </div>

      </article>

    </div>
  );
}


function formatDate(date) {

  if (!date) {
    return "Unknown";
  }

  return new Date(date).toLocaleString();

}


export default KnowledgeArticle;