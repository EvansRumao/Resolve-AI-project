import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createKnowledgeArticle
} from "../services/api";

function CreateKnowledgeArticle() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    tags: "",
    author: "Support Team"
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");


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

      setLoading(true);

      const articleData = {
        title: formData.title.trim(),

        category: formData.category.trim(),

        content: formData.content.trim(),

        author:
          formData.author.trim() ||
          "Support Team",

        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim().toLowerCase())
          .filter(Boolean)
      };


      const data =
        await createKnowledgeArticle(
          articleData
        );


      navigate(
        `/knowledge/${data.article._id}`
      );

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to create article."
      );

    } finally {

      setLoading(false);

    }

  };


  return (
    <div className="max-w-3xl mx-auto">

      <button
        onClick={() => navigate("/knowledge")}
        className="text-blue-600 hover:underline text-sm"
      >
        ← Back to Knowledge Base
      </button>


      <div className="mt-6 mb-8">

        <h1 className="text-3xl font-bold">
          📚 Add Knowledge Article
        </h1>

        <p className="text-slate-500 mt-1">
          Add technical information that support engineers
          and AI can use during incident investigation.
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
            placeholder="e.g. VPN Connection Troubleshooting"
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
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
            placeholder="Write the troubleshooting procedure..."
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <p className="text-xs text-slate-400 mt-2">
            💡 Include symptoms, possible causes and
            recommended troubleshooting steps.
          </p>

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

          <p className="text-xs text-slate-400 mt-2">
            Separate tags using commas.
          </p>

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
            onClick={() => navigate("/knowledge")}
            className="px-5 py-3 border rounded-lg hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : "📚 Save Article"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default CreateKnowledgeArticle;