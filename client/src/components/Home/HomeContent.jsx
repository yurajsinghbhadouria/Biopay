import { useState, useEffect } from "react";
import axios from "axios";
import "./HomeContent.css";
; 

const HomeContent = () => {
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState("");
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const API_BASE = "http://localhost:5000/api/notify";

  // Fetch the email count from the backend
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await axios.get(`${API_BASE}/count`);
        setCount(response.data.count);
      } catch (error) {
        console.error("Error fetching count:", error);
      }
    };

    fetchCount();
    const interval = setInterval(fetchCount, 5000); // Refresh count every 5s
    return () => clearInterval(interval);
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      const response = await axios.post(`${API_BASE}/notifyregister`, { email });

      if (response.status === 201) {
        setMessage("Successfully registered!");
        setEmail("");
        setShowForm(false);
        setCount((prev) => prev + 1);
      }
    } catch (error) {
      console.error("Error submitting email:", error);
      setMessage(error.response?.data?.error || "Failed to register. Try again.");
    }
  };

  return (
    <div className="home-content">
      <div className="hero-section">
        <h1>Welcome to Biopay</h1>
        <p>Revolutionizing payments with biometric security.</p>
        <button className="cta-button" onClick={() => setShowForm(true)}>
          Get Notified at Launch
        </button>

        {showForm && (
          <form className="email-form1" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="email-form-button1">Submit</button>
          </form>
        )}

        {message && <p className="message">{message}</p>}

        <p className="email-counter">People signed up: {count}</p>
      </div>

      <div className="features-section">
        <h2>Why Choose Biopay?</h2>
        <div className="features-grid">
          <div className="feature">
            <i className="fas fa-shield-alt"></i>
            <h3>Secure</h3>
            <p>Utilizes palm vein signatures for unmatched security.</p>
          </div>
          <div className="feature">
            <i className="fas fa-bolt"></i>
            <h3>Fast</h3>
            <p>Complete transactions in seconds.</p>
          </div>
          <div className="feature">
            <i className="fas fa-hand-holding-usd"></i>
            <h3>Convenient</h3>
            <p>No need to carry cards or remember passwords.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeContent;