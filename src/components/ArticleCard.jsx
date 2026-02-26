import { Link } from "react-router-dom";
import "../styles/card.css";

function ArticleCard({ article }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{article.title}</h3>
        <span className="category-badge">{article.category}</span>
      </div>

      <p className="summary">{article.summary}</p>

      <div className="card-footer">
        <div>
          <p className="author">{article.authorName}</p>
          <p className="date">
            {new Date(article.createdAt).toLocaleDateString()}
          </p>
        </div>

        <Link
          to={`/articles/${article.id}`}
          className="read-btn"
        >
          Read Article
        </Link>
      </div>
    </div>
  );
}

export default ArticleCard;