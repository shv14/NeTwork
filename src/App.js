import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import Dashboard from './pages/Dashboard';
import ResumePage from './pages/ResumePage';
import JobsPage from './pages/JobsPage';
import Register from './pages/Register';
import AuthProvider, { AuthContext } from './context/AuthContext';


function App() {

    // const Dashboard = () => <h1>Welcome to the Dashboard!</h1>;


    // const PrivateRoute = ({ children }) => {
    //     const { user, loading } = React.useContext(AuthContext);
    //     if (loading) return <p>Loading...</p>;
    //     return user ? children : <Navigate to="/login" />;
    // };


    // const [allposts, setAllPosts] = useState([]);
    // const loggedInUsername = "Shivansh Srivastav";
    // const userTitle = "Full Stack Developer";
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" exact element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/create-post" element={<CreatePost />} />
                <Route exact path="/login" element={<Login />} />
                <Route exact path="/signup" element={<Signup />} />
                <Route exact path="/resume" element={<ResumePage />} />
                <Route path="/jobs" element={<JobsPage />} />
                {/* <Route path="/register" element={<Register />} /> */}
                <Route path="/create-post" element={<CreatePost 
                // allposts={allposts} setAllPosts={setAllPosts} 
                // loggedInUsername={loggedInUsername} userTitle={userTitle}
                 />} />
            </Routes>
        </Router>
    );
}

export default App;
