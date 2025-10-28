import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("auth_token");

    if (!token) {
      navigate("/");
      return;
    }

    const fetchHome = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/home", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Unauthorized");
        }

        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error(err);
        setError("Unauthorized or session expired.");
        localStorage.removeItem("auth_token");
        navigate("/");
      }
    };

    fetchHome();
  }, [navigate]);

  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token");

    await fetch("http://127.0.0.1:8000/api/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    localStorage.removeItem("auth_token");
    navigate("/");
  };

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Welcome to Home!</h1>
      {user && (
        <div>
          <p>Hello, {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
