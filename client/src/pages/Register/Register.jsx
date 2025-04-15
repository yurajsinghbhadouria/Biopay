import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import "./Register.css";

const Register = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    biometric: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const { name, mobile, email, biometric } = formData;

    if (!biometric.trim()) {
      toast.error("Biometric input is required.");
      return false;
    }

    if (isSignIn) {
      if (!name.trim()) {
        toast.error("Name is required.");
        return false;
      }
      if (!email.match(/^\S+@\S+\.\S+$/)) {
        toast.error("Invalid email format.");
        return false;
      }
      if (!/^\d{10}$/.test(mobile)) {
        toast.error("Mobile number must be 10 digits.");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = { ...formData, biometric: formData.biometric.trim() };

    try {
      if (isSignIn) {
        const response = await axios.post("http://localhost:5000/api/data", payload, {
          headers: { "Content-Type": "application/json" },
        });
        toast.success("Registration Successful! 🎉");
        console.log("API Response:", response.data);
      } else {
        const encodedBiometric = encodeURIComponent(payload.biometric);
        const response = await axios.get(`http://localhost:5000/api/data/${encodedBiometric}`);
        toast.success("Login Successful! 🎉");
        console.log("API Response:", response.data);
      }

      setFormData({ name: "", mobile: "", email: "", biometric: "" });
    } catch (error) {
      const errorMessage =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        "Something went wrong!";
      toast.error(`Error: ${errorMessage}`);
      console.error("API Error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="register-page">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="register-container">
        <div className="flex justify-around mb-6">
          <button className="signbutton" onClick={() => setIsSignIn(true)}>
            Sign In
          </button>
          <button className="loginbutton" onClick={() => setIsSignIn(false)}>
            Login
          </button>
        </div>

        <h2>{isSignIn ? "Sign In" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          {isSignIn && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile No"
                value={formData.mobile}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </>
          )}

          <input
            type="text"
            name="biometric"
            placeholder="Biometric Input"
            value={formData.biometric}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {isSignIn ? "Sign In" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;