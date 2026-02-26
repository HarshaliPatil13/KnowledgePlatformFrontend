import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import "../styles/form.css";
import "../styles/editor.css";
import api from "../services/api";
import toast from "react-hot-toast";
function CreateArticlePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quill, quillRef } = useQuill();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Tech");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [loadingType, setLoadingType] = useState(null);

  // Capture Quill content
  useEffect(() => {
    if (!quill) return;

    const handler = () => {
      setContent(quill.root.innerHTML);
    };

    quill.on("text-change", handler);

    return () => {
      quill.off("text-change", handler);
    };
  }, [quill]);

  //  Edit Mode
  useEffect(() => {
    if (id && quill) {
      api.get(`/articles/${id}`).then((res) => {
        setTitle(res.data.title);
        setCategory(res.data.category);
        setTags(res.data.tags || "");
        setContent(res.data.content);

        quill.root.innerHTML = res.data.content;
      });
    }
  }, [id, quill]);

  const improveWithAI = async () => {
    if (!content || content === "<p><br></p>") {
      alert("Write something before improving.");
      return;
    }

    setLoadingType("improve");

    try {
      const res = await api.post("/ai/improve", {
        content: content,
      });

      if (quill) {
        quill.root.innerHTML = res.data;
      }

      setContent(res.data);
    } catch (error) {
      console.error(error);
      toast.error("AI improvement failed");
    }

    setLoadingType(null);
  };

  
  const suggestTagsWithAI = async () => {
    if (!content || content === "<p><br></p>") {
      alert("Write content before suggesting tags.");
      return;
    }

    setLoadingType("tags");

    try {
      const res = await api.post("/ai/suggest-tags", {
        content: content,
      });

      setTags(res.data.trim());
    } catch (error) {
      console.error(error);
      alert("Tag suggestion failed");
    }

    setLoadingType(null);
  };


  const generateSummaryWithAI = async () => {
    if (!content || content === "<p><br></p>") {
      alert("Write content before generating summary.");
      return;
    }

    setLoadingType("summary");

    try {
      const res = await api.post("/ai/summary", {
        content: content,
      });

      alert("Generated Summary:\n\n" + res.data);
    } catch (error) {
      console.error(error);
     toast.error("Summary generation failed");
    }

    setLoadingType(null);
  };

  
  const submit = async () => {
    if (!title || !content || content === "<p><br></p>") {
      toast.error("Title and content are required.");
      return;
    }

    const articleData = {
      title,
      category,
      content,
      tags,
    };

    try {
      if (id) {
        await api.put(`/articles/${id}`, articleData);
        toast.success("Article updated successfully");
      } else {
        await api.post("/articles", articleData);
        toast.success("Article created successfully");
      }

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h2>{id ? "Edit Article" : "Create Article"}</h2>

      {/* Title */}
      <input
        type="text"
        placeholder="Article Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Tech">Tech</option>
        <option value="AI">AI</option>
        <option value="Backend">Backend</option>
        <option value="Frontend">Frontend</option>
        <option value="DevOps">DevOps</option>
      </select>

      {/* Tags */}
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      {/* Editor */}
      <div style={{ height: "300px", marginBottom: "20px" }}>
        <div ref={quillRef} />
      </div>

      {/* Buttons */}
      <div className="btn-group">
  <button
    onClick={improveWithAI}
    className="btn btn-primary"
    disabled={loadingType === "improve"}
  >
    {loadingType === "improve" ? "Improving..." : "Improve with AI"}
  </button>

  <button
    onClick={suggestTagsWithAI}
    className="btn btn-purple"
    disabled={loadingType === "tags"}
  >
    {loadingType === "tags" ? "Generating..." : "Suggest Tags"}
  </button>

  <button
    onClick={generateSummaryWithAI}
    className="btn btn-success"
    disabled={loadingType === "summary"}
  >
    {loadingType === "summary" ? "Generating..." : "Generate Summary"}
  </button>

  <button
    onClick={submit}
    className="btn btn-publish"
  >
    {id ? "Update Article" : "Publish Article"}
  </button>
</div>
    </div>
  );
}

export default CreateArticlePage;