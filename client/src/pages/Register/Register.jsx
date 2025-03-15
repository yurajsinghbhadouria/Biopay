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

    const payload = {
      ...formData,
      biometric: formData.biometric.trim(),
    };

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
      
      console.error("API Error:", error.response?.data || error.message);
      const errorMessage =
        error.response?.data?.errors?.[0]?.msg || 
        error.response?.data?.message || 
        "Something went wrong!"; 
      toast.error(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <Toaster position="top-center" reverseOrder={false} /> 

      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <div className="flex justify-around mb-6">
          <button
            className="signbutton"
            onClick={() => setIsSignIn(true)}
          >
            Sign In
          </button>
          <button
            className="loginbutton"
            onClick={() => setIsSignIn(false)}
          >
            Login
          </button>
        </div>
        <h1 className="text-2xl font-bold text-center mb-6 form">
          {isSignIn ? "Sign In" : "Login"}
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 formclass">
          {isSignIn && (
            <>
              <div className="formbox">
                <label className="block text-gray-700">Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
              <div className="formbox">
                <label className="block text-gray-700">Mobile No:</label>
                <input
                  type="text"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
              <div className="formbox">
                <label className="block text-gray-700">Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
            </>
          )}
          <div className="formbox">
            <label className="block text-gray-700">Biometric Input:</label>
            <input
              type="text"
              name="biometric"
              value={formData.biometric}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>
          <button type="submit" className="Lastbutton">
            {isSignIn ? "Sign In" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;