import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
    // const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // login(formData.email, formData.password);
    };



    // const [formData, setFormData] = useState({ email: "", password: "" });
    // const navigate = useNavigate();

    // const handleChange = (e) => {
    //     const { name, value } = e.target;
    //     setFormData({ ...formData, [name]: value });
    // };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     const { email, password } = formData;

    //     // Basic validation (Replace this with your authentication logic)
    //     if (email === "test@example.com" && password === "password") {
    //         alert("Login successful!");
    //         navigate("/home"); // Navigate to the home page
    //     } else {
    //         alert("Invalid email or password.");
    //     }
    // };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px" }}>
                <h3 className="text-center mb-4">Login</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-dark w-100">Login</button>
                    <div className="register-link text-center mt-2">
                        <span>Don't have an account? <Link to="/register" className="text-black focus-ring">Register</Link></span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
