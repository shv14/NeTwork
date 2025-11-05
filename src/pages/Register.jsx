// import React, { useContext, useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { AuthContext } from '../context/AuthContext';

// const Register = () => {

//     const { register } = useContext(AuthContext);
//     const [formData, setFormData] = useState({
//         username: '',
//         email: '',
//         password: '',
//         role: 'Student', // Default role
//     });

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         register(formData.username, formData.email, formData.password, formData.role);
//     };


//     // const [formData, setFormData] = useState({
//     //     email: "",
//     //     password: "",
//     //     confirmPassword: "",
//     // });

//     // const navigate = useNavigate();

//     // const handleChange = (e) => {
//     //     const { name, value } = e.target;
//     //     setFormData({ ...formData, [name]: value });
//     // };

//     // const handleSubmit = (e) => {
//     //     e.preventDefault();
//     //     const { email, password, confirmPassword } = formData;

//     //     if (password !== confirmPassword) {
//     //         alert("Passwords do not match!");
//     //         return;
//     //     }

//     //     // Save the user data (you can use an API or local storage)
//     //     console.log("User Registered:", email);
//     //     navigate("/home"); // Navigate to the home page
//     // };

//     return (
//         <div className="d-flex justify-content-center align-items-center vh-100">
//             <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px" }}>
//                 <h3 className="text-center mb-4">Register</h3>
//                 <form onSubmit={handleSubmit}>
//                     <div className="mb-3">
//                         <label htmlFor="email" className="form-label">Email</label>
//                         <input
//                             type="email"
//                             className="form-control"
//                             id="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>
//                     <div className="mb-3">
//                         <label htmlFor="password" className="form-label">Password</label>
//                         <input
//                             type="password"
//                             className="form-control"
//                             id="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>
//                     <div className="mb-3">
//                         <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
//                         <input
//                             type="password"
//                             className="form-control"
//                             id="confirmPassword"
//                             name="confirmPassword"
//                             value={formData.confirmPassword}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>
//                     <select name="role" onChange={handleChange}>
//                         <option value="Student">Student</option>
//                         <option value="Teacher">Teacher</option>
//                         <option value="Alumni">Alumni</option>
//                     </select>
//                     <button type="submit" className="btn btn-dark w-100">Register</button>
//                     <div className="register-link text-center mt-2">
//                         <span>Already registered? <Link to="/login" className="text-black focus-ring">Login</Link></span>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Register;
