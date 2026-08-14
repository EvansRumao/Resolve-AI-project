import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createTicket } from "../services/api";

function CreateTicket() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    reporter: "",
    priority: "P3",
    category: "Uncategorized"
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
      !formData.title ||
      !formData.description ||
      !formData.reporter
    ) {

      setError(
        "Please fill in all required fields."
      );

      return;
    }

    try {

      setLoading(true);

      const data = await createTicket(
        formData
      );

      navigate(`/tickets/${data.ticket._id}`);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to create ticket."
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <div className="max-w-3xl">

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
           Create Support Ticket
        </h1>

        <p className="text-slate-500 mt-1">
          Report a technical issue to the support team.
        </p>

      </div>


      {error && (

        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
           {error}
        </div>

      )}


      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl p-6 space-y-6"
      >

        {/* Title */}

        <div>

          <label className="block font-medium mb-2">
            Issue Title *
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. VPN connection not working"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>


        {/* Description */}

        <div>

          <label className="block font-medium mb-2">
            Issue Description *
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="6"
            placeholder="Describe the problem in detail..."
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>


        {/* Reporter */}

        <div>

          <label className="block font-medium mb-2">
            Reporter *
          </label>

          <input
            type="text"
            name="reporter"
            value={formData.reporter}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>


        {/* Priority */}

        <div>

          <label className="block font-medium mb-2">
            Priority
          </label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 bg-white"
          >

            <option value="P1">
               P1 - Critical
            </option>

            <option value="P2">
              P2 - High
            </option>

            <option value="P3">
               P3 - Medium
            </option>

            <option value="P4">
               P4 - Low
            </option>

          </select>

        </div>


        {/* Category */}

        <div>

          <label className="block font-medium mb-2">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 bg-white"
          >

            <option>
              Uncategorized
            </option>

            <option>
              Network & VPN
            </option>

            <option>
              Email & Collaboration
            </option>

            <option>
              Laptop & Endpoint
            </option>

            <option>
              Security
            </option>

            <option>
              Printers & Devices
            </option>

            <option>
              Access Management
            </option>

            <option>
              ERP / WMS
            </option>

            <option>
              Telephony
            </option>

          </select>

        </div>


        {/* Buttons */}

        <div className="flex justify-end gap-3 pt-4 border-t">

          <button
            type="button"
            onClick={() => navigate("/tickets")}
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
              ? "Creating..."
              : "🚀 Create Ticket"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default CreateTicket;