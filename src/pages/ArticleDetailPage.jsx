import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function ArticleDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    api.get(`/articles/${id}`).then((res) => setArticle(res.data));
  }, [id]);

  if (!article) return <div>Loading...</div>;

  return (
    <div className="container">
      <h2>{article.title}</h2>
      <p><strong>{article.authorName}</strong></p>
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
    </div>
  );
}

export default ArticleDetailPage;