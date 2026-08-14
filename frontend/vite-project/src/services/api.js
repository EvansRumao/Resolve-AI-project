import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api"
});

export const getTickets = async () => {
  const response = await API.get("/tickets");

  return response.data;
};

export const getTicket = async (id) => {
  const response = await API.get(`/tickets/${id}`);

  return response.data;
};

export const createTicket = async (ticketData) => {
  const response = await API.post(
    "/tickets",
    ticketData
  );

  return response.data;
};

export const updateTicket = async (id, ticketData) => {
  const response = await API.put(
    `/tickets/${id}`,
    ticketData
  );

  return response.data;
};

export const deleteTicket = async (id) => {
  const response = await API.delete(
    `/tickets/${id}`
  );

  return response.data;
};

export const getKnowledgeArticles = async () => {
  const response = await API.get("/knowledge");

  return response.data;
};


export const getKnowledgeArticle = async (id) => {
  const response = await API.get(
    `/knowledge/${id}`
  );

  return response.data;
};


export const createKnowledgeArticle = async (
  articleData
) => {
  const response = await API.post(
    "/knowledge",
    articleData
  );

  return response.data;
};


export const updateKnowledgeArticle = async (
  id,
  articleData
) => {
  const response = await API.put(
    `/knowledge/${id}`,
    articleData
  );

  return response.data;
};


export const deleteKnowledgeArticle = async (
  id
) => {
  const response = await API.delete(
    `/knowledge/${id}`
  );

  return response.data;
};

export const analyzeTicket = async (id) => {

  const response = await API.post(
    `/tickets/${id}/analyze`
  );

  return response.data;

};