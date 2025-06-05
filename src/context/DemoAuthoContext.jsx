import { createContext, useState, useEffect } from 'react';
import { auth } from '../firbase/firebase.config';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    signInWithPopup,
    updateProfile
} from 'firebase/auth';
import { googleProvider } from '../firbase/firebase.config';

export const AuthContext = createContext();

export const AuthContextProviders = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );
    const [loading, setLoading] = useState(true);

    // Google login
    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            if (result.user) {
                const userData = {
                    uid: result.user.uid,
                    email: result.user.email,
                    username: result.user.displayName,
                    avatar: result.user.photoURL,
                    phone: result.user.phoneNumber || '',
                    bio: ''  // Add default bio field
                };
                setCurrentUser(userData);
                localStorage.setItem("user", JSON.stringify(userData));
            }
            return result;
        } catch (error) {
            console.error("Google login error:", error);
            throw error;
        }
    };

    // Register with Firebase
    const register = async (email, password, username) => {
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(result.user, {
                displayName: username
            });
            const userData = {
                uid: result.user.uid,
                email: result.user.email,
                username: username,
                avatar: result.user.photoURL || '',
                phone: '',  // Add default phone field
                bio: ''    // Add default bio field
            };
            setCurrentUser(userData);
            localStorage.setItem("user", JSON.stringify(userData));
            return result;
        } catch (error) {
            console.error("Registration error:", error);
            throw error;
        }
    };

    // Login with Firebase
    const login = async (email, password) => {
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            const userData = {
                uid: result.user.uid,
                email: result.user.email,
                username: result.user.displayName,
                avatar: result.user.photoURL || '',
                phone: result.user.phoneNumber || '',
                bio: ''  // Add default bio field
            };
            setCurrentUser(userData);
            localStorage.setItem("user", JSON.stringify(userData));
            return result;
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    };

    // Update user
    const updateUser = async (userData) => {
        try {
            // Update Firebase profile if needed
            if (auth.currentUser && (userData.displayName || userData.photoURL)) {
                await updateProfile(auth.currentUser, {
                    displayName: userData.displayName || auth.currentUser.displayName,
                    photoURL: userData.photoURL || auth.currentUser.photoURL,
                });
            }

            // Update local user state with all fields
            const updatedUser = {
                ...currentUser,
                ...userData,
                // Ensure core fields are not lost
                uid: currentUser.uid,
                email: currentUser.email,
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
            await signOut(auth);
            setCurrentUser(null);
            localStorage.removeItem("user");
        } catch (error) {
            console.error("Logout error:", error);
            throw error;
        }
    };

    // Auth state listener
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const userData = {
                    uid: user.uid,
                    email: user.email,
                    username: user.displayName,
                    avatar: user.photoURL || '',
                    phone: user.phoneNumber || '',
                    bio: ''  // Add default bio field
                };
                setCurrentUser(userData);
                localStorage.setItem("user", JSON.stringify(userData));
            } else {
                setCurrentUser(null);
                localStorage.removeItem("user");
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const value = {
        currentUser,
        register,
        login,
        logout,
        loginWithGoogle,
        updateUser
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};