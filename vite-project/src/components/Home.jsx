import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/"); // redirect na login ako nema usera
    }
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return null; // ne renderuj ništa dok ne redirectuje

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); // redirect na login
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto", textAlign: "center" }}>
      <h1>Welcome, {user.name}!</h1>
      <p>Email: {user.email}</p>
      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#ff4d4f",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
