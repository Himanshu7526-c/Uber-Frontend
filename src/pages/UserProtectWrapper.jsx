import React, { useContext, useEffect, useState } from 'react';
import { UserDataContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserProtectWrapper = ({ children }) => {
    const navigate = useNavigate();
    const { user, setUser } = useContext(UserDataContext);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');

            try {
                // Try cookie-based auth first
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
                    withCredentials: true
                });

                setUser(res.data);
                setIsLoading(false);
            } catch (cookieErr) {
                console.warn('Cookie-based auth failed, trying token...', cookieErr?.response?.data);

                if (!token) {
                    console.error('No token in localStorage either');
                    setUser(null);
                    navigate('/login');
                    return;
                }

                try {
                    const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });

                    setUser(res.data);
                    setIsLoading(false);
                } catch (tokenErr) {
                    console.error('Token-based auth also failed', tokenErr?.response?.data);
                    localStorage.removeItem('token');
                    setUser(null);
                    navigate('/login');
                }
            }
        };

        checkAuth();
    }, [navigate, setUser]);

    if (isLoading) return <div>Loading...</div>;

    return <>{children}</>;
};

export default UserProtectWrapper;
