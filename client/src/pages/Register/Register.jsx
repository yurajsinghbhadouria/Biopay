// const Register = ()=>{
//     return (
//         <>
//         <h1>Register</h1>
//         </>
//     )
// }
// export default Register;

import { useState } from "react";
import "./Register.css";

const Register = () => {
    const [isSignIn, setIsSignIn] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        email: "",
        biometric: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(isSignIn ? "Sign In Data:" : "Login Data:", formData);
        alert(isSignIn ? "Sign In Successful!" : "Login Successful!");
    };

    return (
        <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-96 ">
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
                <h1 className="text-2xl font-bold text-center mb-6 form">{isSignIn ? "Sign In" : "Login"}</h1>
                <form onSubmit={handleSubmit} className="space-y-4 formclass">
                    <div className="formbox">
                        <label className="block text-gray-700 ">Name:</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full p-2 border rounded-lg"
                            required
                        />
                    </div>
                    {isSignIn && (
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
                    )}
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
                    <div className="formbox">
                        <label className="block text-gray-700">Biometric (Text):</label>
                        <input
                            id="Biometric"
                            type="text"
                            name="biometric"
                            value={formData.biometric}
                            onChange={handleChange}
                            className="w-full p-2 border rounded-lg"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="Lastbutton"
                    >
                        {isSignIn ? "Sign In" : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;
