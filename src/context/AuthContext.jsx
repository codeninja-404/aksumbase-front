import { createContext, useState, useEffect } from 'react';
import { apiRequest } from '../lib/apiRequest';
import { app } from '../firbase/firebase.config';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

const auth = getAuth(app);


export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const googleProvider = new GoogleAuthProvider();

    const loginWithGoogle = async () => {
        try{
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            console.log(user);
        } catch (error) {
            console.error("Google login error:", error);
            throw error;
        }
    };
    

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setCurrentUser(null);
                    setLoading(false);
                    return;
                }

                const res = await apiRequest.get("/users/me");
                if (res.data.success) {
                    setCurrentUser(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching user:", error);
                setCurrentUser(null);
                localStorage.removeItem('token');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const isAdmin = currentUser?.role === 'admin';

    

    // Register with API
    const register = async (email, password, username) => {
        try {
            const response = await apiRequest.post('/auth/register', {
                email,
                password,
                username
            });
            
            if (response.data.success) {
                const userData = {
                    id: response.data.data.id,
                    email: response.data.data.email,
                    username: response.data.data.username,
                    avatar: response.data.data.avatar || '',
                    phone: '',
                    bio: ''
                };
                setCurrentUser(userData);
                localStorage.setItem("user", JSON.stringify(userData));
                localStorage.setItem("token", response.data.token);
            }
            return response.data;
        } catch (error) {
            console.error("Registration error:", error);
            throw error;
        }
    };

    // Login with API
    const login = async (email, password) => {
        try {
            const res = await apiRequest.post("/auth/login", {
                email,
                password
            });
            if (res.data.success) {
                localStorage.setItem('token', res.data.token);
                setCurrentUser(res.data.data);
            }
            return res;
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    };

    // Update user
    const updateUser = async (userData) => {
        try {
            // Update local user state with all fields
            const updatedUser = {
                ...currentUser,
                ...userData,
            };
            
            setCurrentUser(updatedUser);
            localStorage.setItem("user", JSON.stringify(updatedUser));
            return updatedUser;
        } catch (error) {
            console.error("Error updating user:", error);
            throw error;
        }
    };

    // Logout
    const logout = async () => {
        try {
            await apiRequest.post("/auth/logout");
            localStorage.removeItem('token');
            setCurrentUser(null);
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    const value = {
        currentUser,
        register,
        login,
        logout,
        loginWithGoogle,
        updateUser,
        loading,
        isAdmin
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}; 