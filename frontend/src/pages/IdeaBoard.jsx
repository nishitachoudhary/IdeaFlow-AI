// src/pages/IdeaBoard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

const API_BASE = "http://localhost:5000/api"; 

export default function IdeaBoard() {
  const [ideas, setIdeas] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchIdeas = async () => {
  try {
    const res = await axios.get(`${API_BASE}/ideas`);
    if (res.data && Array.isArray(res.data.data)) {
      setIdeas(res.data.data);
    } else {
      setIdeas([]);
    }
  } catch (err) {
    console.error("Error fetching ideas:", err);
    setIdeas([]);
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    try {
      await axios.post(`${API_BASE}/ideas`, {
        title,
        description,
      });
      setTitle("");
      setDescription("");
      fetchIdeas();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpvote = async (id) => {
    try {
      await axios.patch(`${API_BASE}/ideas/${id}/upvote`);
      fetchIdeas();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  return (
    <div className="w-screen min-h-screen bg-gradient-to-r from-gray-900 via-indigo-900 to-gray-800 text-white">
       <Header />
      <div className="w-full max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-center mb-8 flex items-center justify-center gap-3">
          🚀 Idea Board
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 mb-10 bg-gray-900 p-6 rounded-xl shadow-lg"
        >
          <input
            type="text"
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your idea a title..."
            className="px-4 py-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <textarea
            maxLength={280}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your idea..."
            className="px-4 py-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            rows="4"
          />
          <button
            type="submit"
            className="self-start px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition"
          >
            Submit Idea
          </button>
        </form>

        {ideas.length === 0 ? (
          <p className="text-center text-gray-400">
            No ideas yet. Be the first to add one!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <div
                key={idea.id}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transition"
              >
                <h2 className="font-bold text-lg mb-2">{idea.title}</h2>
                <p className="text-gray-300 mb-4">{idea.description}</p>
                <button
                  onClick={() => handleUpvote(idea.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg transition"
                >
                  👍 Upvote <span>{idea.votes}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
       <Footer />
    </div>
  );
}
