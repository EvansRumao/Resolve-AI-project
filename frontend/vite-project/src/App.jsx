import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/components/Layout.jsx";
import Dashboard from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/pages/ Dashboard.jsx";
import Tickets from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/pages/Tickets.jsx";
import CreateTicket from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/pages/CreateTicket.jsx";
import TicketDetails from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/pages/TicketDetails.jsx";
import KnowledgeBase from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/pages/KnowledgeBase.jsx";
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