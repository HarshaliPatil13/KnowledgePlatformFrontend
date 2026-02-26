import { useEffect, useState } from "react";
import api from "../services/api";
import ArticleCard from "../components/ArticleCard";
import "../styles/home.css";

function HomePage() {
  const [articles, setArticles] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const res = await api.get("/articles");
    setArticles(res.data);
  };

  const handleSearch = async () => {
    if (!keyword && !category) {
      fetchAll();
      return;
    }

    if (keyword) {
      const res = await api.get(`/articles/search?keyword=${keyword}`);
      setArticles(res.data);
    }

    if (category) {
      const res = await api.get(`/articles/category?category=${category}`);
      setArticles(res.data);
    }
  };

  return (
    <div className="page-wrapper">

      <div className="page-header">
        <h2>All Articles</h2>
      </div>

      {/* 🔍 SEARCH SECTION SEPARATE */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search by title, content, tags..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Tech">Tech</option>
          <option value="AI">AI</option>
          <option value="Backend">Backend</option>
          <option value="Frontend">Frontend</option>
          <option value="DevOps">DevOps</option>
        </select>

        <button onClick={handleSearch}>Search</button>
      </div>

      {/* 📰 ARTICLE LIST */}
      <div className="article-list">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>

    </div>
  );
}

export default HomePage;