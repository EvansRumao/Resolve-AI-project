import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getTickets } from "../services/api";

function Tickets() {

  const [tickets, setTickets] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("ALL");


  useEffect(() => {

    loadTickets();

  }, []);


  const loadTickets = async () => {

    try {

      setLoading(true);

      const data = await getTickets();

      setTickets(data.tickets);

    } catch (error) {

      console.error(error);

      setError(
        "Unable to load tickets."
      );

    } finally {

      setLoading(false);

    }

  };


  // 🔎 Filter tickets

  const filteredTickets = tickets.filter((ticket) => {

    const searchValue = search.toLowerCase();

    const matchesSearch =
      ticket.title
        ?.toLowerCase()
        .includes(searchValue) ||

      ticket.description
        ?.toLowerCase()
        .includes(searchValue) ||

      ticket.category
        ?.toLowerCase()
        .includes(searchValue);


    const matchesStatus =
      statusFilter === "ALL" ||
      ticket.status === statusFilter;


    return matchesSearch && matchesStatus;

  });


  if (loading) {

    return (
      <div>

        <h1 className="text-3xl font-bold">
          🎫 Tickets
        </h1>

        <p className="mt-6 text-slate-500">
          Loading tickets...
        </p>

      </div>
    );

  }


  return (
    <div>

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            🎫 Tickets
          </h1>

          <p className="text-slate-500 mt-1">
            Manage support incidents
          </p>

        </div>

        <Link
          to="/tickets/create"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
        >
          ➕ Create Ticket
        </Link>

      </div>


      {/* Error */}

      {error && (

        <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-lg">
          ⚠️ {error}
        </div>

      )}


      {/* Filters */}

      <div className="bg-white border rounded-xl p-4 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Search */}

          <input
            type="text"
            placeholder="🔍 Search tickets..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="border rounded-lg px-4 py-3"
          />


          {/* Status */}

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className="border rounded-lg px-4 py-3 bg-white"
          >

            <option value="ALL">
              All Statuses
            </option>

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


          {/* Count */}

          <div className="flex items-center justify-end text-slate-500">

            Showing{" "}
            <span className="font-semibold mx-1">
              {filteredTickets.length}
            </span>

            tickets

          </div>

        </div>

      </div>


      {/* Ticket list */}

      <div className="bg-white rounded-xl border overflow-hidden">

        {filteredTickets.length === 0 ? (

          <div className="p-12 text-center">

            <div className="text-4xl">
              🔎
            </div>

            <p className="mt-3 text-slate-500">
              No tickets match your search.
            </p>

          </div>

        ) : (

          <div className="divide-y">

            {filteredTickets.map((ticket) => (

              <Link
                key={ticket._id}
                to={`/tickets/${ticket._id}`}
                className="block p-5 hover:bg-slate-50 transition"
              >

                <div className="flex items-center justify-between gap-5">

                  <div className="min-w-0">

                    <h3 className="font-semibold text-lg truncate">
                      {ticket.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      {ticket.category}
                    </p>

                    <p className="text-sm text-slate-400 mt-2 truncate">
                      {ticket.description}
                    </p>

                  </div>


                  <div className="flex items-center gap-3 shrink-0">

                    <PriorityBadge
                      priority={ticket.priority}
                    />

                    <StatusBadge
                      status={ticket.status}
                    />

                  </div>

                </div>

                <p className="text-sm text-slate-500 mt-3">
                  👤 {ticket.reporter}
                </p>

              </Link>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}


// 🎯 Priority badge

function PriorityBadge({ priority }) {

  const styles = {
    P1: "bg-red-100 text-red-700",
    P2: "bg-orange-100 text-orange-700",
    P3: "bg-yellow-100 text-yellow-700",
    P4: "bg-green-100 text-green-700"
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        styles[priority] || "bg-slate-100"
      }`}
    >
      {priority}
    </span>
  );
}


// 🔄 Status badge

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
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        styles[status] || "bg-slate-100"
      }`}
    >
      {labels[status] || status}
    </span>
  );
}


export default Tickets;