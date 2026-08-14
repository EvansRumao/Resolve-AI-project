import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getTicket,
  updateTicket,
  analyzeTicket
} from "../services/api";

import {
  getTicket,
  updateTicket
} from "../services/api";

function TicketDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [analyzing, setAnalyzing] =
  useState(false);

const [aiAnalysis, setAiAnalysis] =
  useState(null);

const [knowledgeUsed, setKnowledgeUsed] =
  useState([]);

  const [ticket, setTicket] = useState(null);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  // 🔄 Editable fields
  const [status, setStatus] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [assignedTeam, setAssignedTeam] = useState("");


  // 🎫 Fetch ticket
  useEffect(() => {

    loadTicket();

  }, [id]);


  const loadTicket = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getTicket(id);

      setTicket(data.ticket);

      setAiAnalysis(
        data.ticket.aiAnalysis || null
      );

      setKnowledgeUsed(
        data.ticket.aiAnalysis?.knowledgeUsed || []
      );

      setStatus(data.ticket.status || "OPEN");

      setAssignedTo(data.ticket.assignedTo || "");

      setAssignedTeam(data.ticket.assignedTeam || "");

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to load ticket."
      );

    } finally {

      setLoading(false);

    }

  };

  const handleAnalyze = async () => {

  try {

    setAnalyzing(true);
    setError("");
    setSuccess("");

    const data =
      await analyzeTicket(id);


    setTicket(data.ticket);

    setAiAnalysis(
      data.analysis
    );

    setKnowledgeUsed(
      data.knowledgeUsed || []
    );


    setSuccess(
      "🤖 AI analysis completed successfully!"
    );

  } catch (error) {

    console.error(error);

    setError(
      error.response?.data?.message ||
      "AI analysis failed."
    );

  } finally {

    setAnalyzing(false);

  }

};

  // 💾 Save ticket changes
  const handleSave = async () => {

    try {

      setSaving(true);
      setError("");
      setSuccess("");

      const data = await updateTicket(id, {
        status,
        assignedTo: assignedTo || null,
        assignedTeam: assignedTeam || null
      });

      setTicket(data.ticket);

      setSuccess(
        "✅ Ticket updated successfully!"
      );

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to update ticket."
      );

    } finally {

      setSaving(false);

    }

  };


  // ⏳ Loading
  if (loading) {

    return (
      <div className="flex items-center justify-center py-20">

        <div className="text-center">

          <div className="text-4xl">
            🎫
          </div>

          <p className="mt-3 text-slate-500">
            Loading ticket...
          </p>

        </div>

      </div>
    );

  }


  // ❌ Error
  if (error && !ticket) {

    return (
      <div>

        <Link
          to="/tickets"
          className="text-blue-600 hover:underline"
        >
          ← Back to Tickets
        </Link>

        <div className="mt-6 bg-red-50 border border-red-200 text-red-600 p-5 rounded-lg">
          ⚠️ {error}
        </div>

      </div>
    );

  }


  if (!ticket) {
    return null;
  }


  return (
    <div className="max-w-6xl mx-auto">

      {/* Header */}

      <div className="flex items-start justify-between mb-8">

        <div>

          <Link
            to="/tickets"
            className="text-blue-600 hover:underline text-sm"
          >
            ← Back to Tickets
          </Link>

          <div className="flex items-center gap-3 mt-4">

            <h1 className="text-3xl font-bold">
              🎫 {ticket.title}
            </h1>

          </div>

          <p className="text-sm text-slate-500 mt-2">
            Ticket ID: {ticket._id}
          </p>

        </div>


        <StatusBadge status={ticket.status} />

      </div>


      {/* Error */}

      {error && (

        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
          ⚠️ {error}
        </div>

      )}


      {/* Success */}

      {success && (

        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg">
          {success}
        </div>

      )}


      {/* Main information */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left content */}

        <div className="lg:col-span-2 space-y-6">

          {/* Description */}

          <section className="bg-white border rounded-xl p-6">

            <h2 className="text-lg font-semibold mb-4">
              📝 Issue Description
            </h2>

            <p className="text-slate-600 leading-7 whitespace-pre-wrap">
              {ticket.description}
            </p>

          </section>


          {/* Ticket metadata */}

          <section className="bg-white border rounded-xl p-6">

            <h2 className="text-lg font-semibold mb-5">
              📋 Ticket Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <InfoItem
                label="👤 Reporter"
                value={ticket.reporter}
              />

              <InfoItem
                label="🎯 Priority"
                value={ticket.priority}
              />

              <InfoItem
                label="🏷️ Category"
                value={ticket.category}
              />

              <InfoItem
                label="📅 Created"
                value={formatDate(ticket.createdAt)}
              />

              <InfoItem
                label="🔄 Last Updated"
                value={formatDate(ticket.updatedAt)}
              />

            </div>

          </section>


          {/* 🤖 AI placeholder */}
          {/* 🤖 AI placeholder */}

<section className="bg-white border rounded-xl p-6">

  <div className="flex items-center justify-between">

    <div>

      <h2 className="text-lg font-semibold">
        🤖 AI Analysis
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        AI-powered investigation assistance
      </p>

    </div>

    <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm">
      Coming Soon 🚀
    </span>

  </div>

  <div className="mt-6 bg-slate-50 rounded-lg p-6 text-center">

    <div className="text-4xl">
      🤖
    </div>

    <p className="font-medium mt-3">
      AI analysis will appear here
    </p>

    <p className="text-sm text-slate-500 mt-1">
      We'll connect this ticket to the AI engine later.
    </p>

  </div>

</section>

          <section className="bg-white border rounded-xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-lg font-semibold">
                  🤖 AI Analysis
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  AI-powered investigation assistance
                </p>

              </div>

              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm">
                Coming Soon 🚀
              </span>

            </div>

            <div className="mt-6 bg-slate-50 rounded-lg p-6 text-center">

              <div className="text-4xl">
                🤖
              </div>

              <p className="font-medium mt-3">
                AI analysis will appear here
              </p>

              <p className="text-sm text-slate-500 mt-1">
                We'll connect this ticket to the AI engine later.
              </p>

            </div>

          </section>


          {/* 📚 Knowledge placeholder */}

          <section className="bg-white border rounded-xl p-6">

            <h2 className="text-lg font-semibold">
              📚 Relevant Knowledge
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Support information related to this incident
            </p>

            <div className="mt-5 bg-slate-50 rounded-lg p-6 text-center">

              <div className="text-3xl">
                📚
              </div>

              <p className="text-slate-500 mt-2">
                Relevant knowledge articles will appear here.
              </p>

            </div>

          </section>

        </div>


        {/* Right sidebar */}

        <div className="space-y-6">

          {/* Manage ticket */}

          <section className="bg-white border rounded-xl p-6">

            <h2 className="text-lg font-semibold mb-5">
              ⚙️ Manage Ticket
            </h2>


            {/* Status */}

            <div className="mb-5">

              <label className="block text-sm font-medium mb-2">
                🔄 Status
              </label>

              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value)
                }
                className="w-full border rounded-lg px-3 py-3 bg-white"
              >

                <option value="OPEN">
                  🟡 Open
                </option>

                <option value="ANALYZING">
                  🤖 Analyzing
                </option>

                <option value="IN_PROGRESS">
                  🔵 In Progress
                </option>

                <option value="WAITING_FOR_USER">
                  🟠 Waiting for User
                </option>

                <option value="RESOLVED">
                  🟢 Resolved
                </option>

                <option value="CLOSED">
                  ⚫ Closed
                </option>

              </select>

            </div>


            {/* Assigned engineer */}

            <div className="mb-5">

              <label className="block text-sm font-medium mb-2">
                Assigned Engineer
              </label>

              <input
                type="text"
                value={assignedTo}
                onChange={(event) =>
                  setAssignedTo(event.target.value)
                }
                placeholder="e.g. Evans"
                className="w-full border rounded-lg px-3 py-3"
              />

            </div>


            {/* Assigned team */}

            <div className="mb-5">

              <label className="block text-sm font-medium mb-2">
                👥 Assigned Team
              </label>

              <select
                value={assignedTeam}
                onChange={(event) =>
                  setAssignedTeam(event.target.value)
                }
                className="w-full border rounded-lg px-3 py-3 bg-white"
              >

                <option value="">
                  Select team
                </option>

                <option value="Network">
                   Network
                </option>

                <option value="Security">
                   Security
                </option>

                <option value="Endpoint">
                   Endpoint
                </option>

                <option value="Email">
                  Email & Collaboration
                </option>

                <option value="Business Applications">
                   Business Applications
                </option>

                <option value="Service Desk">
                   Service Desk
                </option>

              </select>

            </div>


            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : "Save Changes"}
            </button>

          </section>


          {/* Resolution */}

          <section className="bg-white border rounded-xl p-6">

            <h2 className="text-lg font-semibold">
               Resolution
            </h2>

            {ticket.resolution?.description ? (

              <div className="mt-4">

                <p className="text-sm text-slate-600">
                  {ticket.resolution.description}
                </p>

                <p className="text-xs text-slate-400 mt-3">
                  Resolved by {ticket.resolution.resolvedBy}
                </p>

              </div>

            ) : (

              <div className="mt-4 bg-slate-50 rounded-lg p-4">

                <p className="text-sm text-slate-500">
                  This ticket has not been resolved yet.
                </p>

              </div>

            )}

          </section>

        </div>

      </div>

    </div>
  );
}


//Information component

function InfoItem({ label, value }) {

  return (
    <div>

      <p className="text-sm text-slate-500">
        {label}
      </p>

      <p className="font-medium mt-1">
        {value || "Not assigned"}
      </p>

    </div>
  );

}


//Status badge

function StatusBadge({ status }) {

  const styles = {
    OPEN: "bg-yellow-100 text-yellow-700",
    ANALYZING: "bg-purple-100 text-purple-700",
    IN_PROGRESS: "bg-blue-100 text-blue-700",
    WAITING_FOR_USER: "bg-orange-100 text-orange-700",
    RESOLVED: "bg-green-100 text-green-700",
    CLOSED: "bg-slate-200 text-slate-700"
  };

  const labels = {
    OPEN: "🟡 OPEN",
    ANALYZING: "🤖 ANALYZING",
    IN_PROGRESS: "🔵 IN PROGRESS",
    WAITING_FOR_USER: "🟠 WAITING",
    RESOLVED: "🟢 RESOLVED",
    CLOSED: "⚫ CLOSED"
  };

  return (
    <span
      className={`px-4 py-2 rounded-full text-sm font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {labels[status] || status}
    </span>
  );
}


// Format date

function formatDate(date) {

  if (!date) {
    return "Unknown";
  }

  return new Date(date).toLocaleString();
}


export default TicketDetails;