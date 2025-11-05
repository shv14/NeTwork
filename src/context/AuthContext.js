import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axios';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Check if the user is already logged in (from token)
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            axiosInstance
                .get('/auth/me', { headers: { Authorization: `Bearer ${token}` } })
                .then((response) => {
                    setUser(response.data.user);
                })
                .catch(() => {
                    localStorage.removeItem('token');
                    setUser(null);
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        try {
            const response = await axiosInstance.post('/auth/login', { email, password });
            const { token, user } = response.data;
            localStorage.setItem('token', token);
            setUser(user);
            navigate('/dashboard');
        } catch (error) {
            console.error('Login failed:', error.response?.data?.error || error.message);
            alert('Invalid credentials.');
        }
    };

    const register = async (username, email, password, role) => {
        try {
            await axiosInstance.post('/auth/register', { username, email, password, role });
            alert('Registration successful. You can now log in.');
            navigate('/login');
        } catch (error) {
            console.error('Registration failed:', error.response?.data?.error || error.message);
            alert('Registration failed.');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
