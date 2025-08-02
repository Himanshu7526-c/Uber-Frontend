import React, { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    const logout = async () => {
      try {
        await axios.get(`${import.meta.env.VITE_BASE_URL}/users/logout`, {
          withCredentials: true, // ✅ Important for cookie-based logout
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
          }
        });

        localStorage.removeItem('token'); // ✅ Optional: Clean up token if used
        navigate('/login');
      } catch (err) {
        console.error('Logout failed:', err.response?.data || err.message);
        localStorage.removeItem('token');
        navigate('/login');
      }
    };

    logout();
  }, [navigate]);

  return <div>UserLogout...</div>;
};

export default UserLogout;
