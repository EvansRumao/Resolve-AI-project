import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getKnowledgeArticle,
  updateKnowledgeArticle
} from "../services/api";

function EditKnowledgeArticle() {

  const { id } = useParams();

  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    tags: "",
    author: ""
  });


  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");


  useEffect(() => {

    loadArticle();

  }, [id]);


  const loadArticle = async () => {

    try {

      const data =
        await getKnowledgeArticle(id);

      const article = data.article;

      setFormData({
        title: article.title || "",
        category: article.category || "",
        content: article.content || "",
        tags: article.tags?.join(", ") || "",
        author: article.author || ""
      });

    } catch (error) {

      console.error(error);

      setError(
        "Unable to load article."
      );

    } finally {

      setLoading(false);

    }

  };


  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

  };


  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");


    if (
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.content.trim()
    ) {

      setError(
        "Title, category and content are required."
      );

      return;
    }


    try {

      setSaving(true);


      const articleData = {

        title: formData.title.trim(),

        category: formData.category.trim(),

        content: formData.content.trim(),

        author:
          formData.author.trim() ||
          "Support Team",

        tags: formData.tags
          .split(",")
          .map((tag) =>
            tag.trim().toLowerCase()
          )
          .filter(Boolean)

      };


      await updateKnowledgeArticle(
        id,
        articleData
      );


      navigate(`/knowledge/${id}`);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to update article."
      );

    } finally {

      setSaving(false);

    }

  };


  if (loading) {

    return (
      <div className="text-center py-20">
        📚 Loading article...
      </div>
    );

  }


  return (
    <div className="max-w-3xl mx-auto">

      <button
        onClick={() =>
          navigate(`/knowledge/${id}`)
        }
        className="text-blue-600 hover:underline text-sm"
      >
        ← Back to Article
      </button>


      <div className="mt-6 mb-8">

        <h1 className="text-3xl font-bold">
          ✏️ Edit Knowledge Article
        </h1>

        <p className="text-slate-500 mt-1">
          Update the technical information used by
          support engineers and AI.
        </p>

      </div>


      {error && (

        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
          ⚠️ {error}
        </div>

      )}


      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl p-6 space-y-6"
      >

        {/* Title */}

        <div>

          <label className="block font-medium mb-2">
            Article Title *
          </label>

          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          />

        </div>


        {/* Category */}

        <div>

          <label className="block font-medium mb-2">
            Category *
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 bg-white"
          >

            <option value="">
              Select category
            </option>

            <option value="Network & VPN">
              🌐 Network & VPN
            </option>

            <option value="Access Management">
              🔐 Access Management
            </option>

            <option value="Email & Collaboration">
              📧 Email & Collaboration
            </option>

            <option value="Laptop & Endpoint">
              💻 Laptop & Endpoint
            </option>

            <option value="Security">
              🛡️ Security
            </option>

            <option value="Printers & Devices">
              🖨️ Printers & Devices
            </option>

            <option value="ERP / WMS">
              📦 ERP / WMS
            </option>

            <option value="Telephony">
              📞 Telephony
            </option>

          </select>

        </div>


        {/* Content */}

        <div>

          <label className="block font-medium mb-2">
            Article Content *
          </label>

          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="12"
            className="w-full border rounded-lg px-4 py-3"
          />

        </div>


        {/* Tags */}

        <div>

          <label className="block font-medium mb-2">
            🔎 Tags
          </label>

          <input
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="vpn, network, authentication"
            className="w-full border rounded-lg px-4 py-3"
          />

        </div>


        {/* Author */}

        <div>

          <label className="block font-medium mb-2">
            👤 Author
          </label>

          <input
            name="author"
            value={formData.author}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          />

        </div>


        {/* Buttons */}

        <div className="flex justify-end gap-3 pt-5 border-t">

          <button
            type="button"
            onClick={() =>
              navigate(`/knowledge/${id}`)
            }
            className="px-5 py-3 border rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-3 bg-blue-600 text-white rounded-lg disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : "💾 Save Changes"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditKnowledgeArticle;