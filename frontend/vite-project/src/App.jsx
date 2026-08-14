import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import CreateTicket from "./pages/CreateTicket";
import TicketDetails from "./pages/TicketDetails";
import KnowledgeBase from "./pages/KnowledgeBase";
import KnowledgeArticle from "./pages/KnowledgeArticle";
import CreateKnowledgeArticle from "./pages/CreateKnowledgeArticle";
import EditKnowledgeArticle from "./pages/EditKnowledgeArticle";

function App() {
  return (
    <BrowserRouter>
    <Layout>
      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/tickets" element={<Tickets />} />

        <Route
          path="/tickets/create"
          element={<CreateTicket />}
        />

        <Route
          path="/tickets/:id"
          element={<TicketDetails />}
        />

        <Route
          path="/knowledge"
          element={<KnowledgeBase />}
        />

         <Route
            path="/knowledge/create"
            element={<CreateKnowledgeArticle />}
          />
           <Route
            path="/knowledge/:id/edit"
            element={<EditKnowledgeArticle />}
        />


          <Route
            path="/knowledge/:id"
            element={<KnowledgeArticle />}
          />
      </Routes>

        
         

        
      </Layout>
    </BrowserRouter>
  );
}

export default App;