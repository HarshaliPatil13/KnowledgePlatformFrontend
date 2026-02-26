import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <Link to="/">Home</Link>

      {token && <Link to="/create">New Article</Link>}
      {token && <Link to="/dashboard">My Articles</Link>}

      {!token && <Link to="/login">Login</Link>}
      {!token && <Link to="/signup">Signup</Link>}

      {token && <button onClick={logout}>Logout</button>}
    </div>
  );
}

export default Navbar;