import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getKnowledgeArticles
} from "/Users/evansrumao/Desktop/resolve-ai/frontend/vite-project/src/services/api.js";

// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:3000/api"
// });


function KnowledgeBase() {

  const [articles, setArticles] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("ALL");


  useEffect(() => {

    loadArticles();

  }, []);


  const loadArticles = async () => {

    try {

     const data =
  await getKnowledgeArticles();

setArticles(data.articles);


    } catch (error) {

      console.error(error);

      setError(
        "Unable to load knowledge articles."
      );

    } finally {

      setLoading(false);

    }

  };


  const categories = [
    ...new Set(
      articles.map(
        (article) => article.category
      )
    )
  ];


  const filteredArticles =
    articles.filter((article) => {

      const searchValue =
        search.toLowerCase();

      const matchesSearch =
        article.title
          .toLowerCase()
          .includes(searchValue) ||

        article.content
          .toLowerCase()
          .includes(searchValue) ||

        article.tags.some((tag) =>
          tag.toLowerCase()
            .includes(searchValue)
        );


      const matchesCategory =
        category === "ALL" ||
        article.category === category;


      return (
        matchesSearch &&
        matchesCategory
      );

    });


  if (loading) {

    return (
      <div className="text-center py-20">
         Loading knowledge base...
      </div>
    );

  }


  return (
    <div>

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Knowledge Base
          </h1>

          <p className="text-slate-500 mt-1">
            Technical support information for engineers
          </p>

        </div>

        <Link
          to="/knowledge/create"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          Add Article
        </Link>

      </div>


      {/* Error */}

      {error && (

        <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-lg">
          {error}
        </div>

      )}


      {/* Filters */}

      <div className="bg-white border rounded-xl p-4 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder=" Search knowledge..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="border rounded-lg px-4 py-3"
          />

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            className="border rounded-lg px-4 py-3 bg-white"
          >

            <option value="ALL">
              All Categories
            </option>

            {categories.map(
              (item) => (

                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>

              )
            )}

          </select>

        </div>

      </div>


      {/* Articles */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {filteredArticles.map(
          (article) => (

            <Link
              key={article._id}
              to={`/knowledge/${article._id}`}
              className="bg-white border rounded-xl p-6 hover:shadow-md transition"
            >

              <div className="flex items-start justify-between gap-4">

                <div>

                  <h2 className="font-semibold text-lg">
                     {article.title}
                  </h2>

                  <p className="text-sm text-blue-600 mt-2">
                    {article.category}
                  </p>

                </div>

                <span className="text-2xl">
                  
                </span>

              </div>


              <p className="text-sm text-slate-500 mt-4 line-clamp-3">
                {article.content}
              </p>


              <div className="flex flex-wrap gap-2 mt-5">

                {article.tags.map(
                  (tag) => (

                    <span
                      key={tag}
                      className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs"
                    >
                      #{tag}
                    </span>

                  )
                )}

              </div>

            </Link>

          )
        )}

      </div>


      {filteredArticles.length === 0 && (

        <div className="bg-white border rounded-xl p-12 text-center">

          <div className="text-4xl">
            
          </div>

          <p className="text-slate-500 mt-3">
            No articles found.
          </p>

        </div>

      )}

    </div>
  );
}

export default KnowledgeBase;