import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/dashboard.css";

function DashboardPage() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetchMyArticles();
  }, []);

  const fetchMyArticles = async () => {
    try {
      const res = await api.get("/articles/my");
      setArticles(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteArticle = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this article?"
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/articles/${id}`);
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="dashboard-container">
      <h2>My Articles</h2>

      {articles.length === 0 && (
        <p className="empty-state">No articles created yet.</p>
      )}

      {articles.map((a) => (
        <div key={a.id} className="dashboard-card">
          <div className="card-left">
            <h3>{a.title}</h3>
            <p className="category">{a.category}</p>
            <p className="date">
              {new Date(a.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="card-actions">
            <Link to={`/articles/${a.id}`} className="btn btn-primary">
              View
            </Link>

            <Link to={`/edit/${a.id}`} className="btn btn-success">
              Edit
            </Link>

            <button
              onClick={() => deleteArticle(a.id)}
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardPage;