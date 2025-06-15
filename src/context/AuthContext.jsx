// // import { createContext, useState, useEffect } from 'react';
// // import { apiRequest } from '../lib/apiRequest';
// // import { app } from '../firbase/firebase.config';
// // import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// // const auth = getAuth(app);

// // export const AuthContext = createContext();

// // export const AuthContextProvider = ({ children }) => {
// //     const [currentUser, setCurrentUser] = useState(null);
// //     const [loading, setLoading] = useState(true);

// //     const googleProvider = new GoogleAuthProvider();

// //     const loginWithGoogle = async () => {
// //         try{
// //             const result = await signInWithPopup(auth, googleProvider);
// //             const user = result.user;
// //             console.log(user);
// //         } catch (error) {
// //             console.error("Google login error:", error);
// //             throw error;
// //         }
// //     };

// //     useEffect(() => {
// //         const fetchUser = async () => {
// //             try {
// //                 const token = localStorage.getItem('token');
// //                 if (!token) {
// //                     setCurrentUser(null);
// //                     setLoading(false);
// //                     return;
// //                 }

// //                 const res = await apiRequest.get("/users/me");
// //                 if (res.data.success) {
// //                     setCurrentUser(res.data.data);
// //                 }
// //             } catch (error) {
// //                 console.error("Error fetching user:", error);
// //                 setCurrentUser(null);
// //                 localStorage.removeItem('token');
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchUser();
// //     }, []);

// //     const isAdmin = currentUser?.role === 'admin';

// //     // Register with API
// //     const register = async (email, password, username) => {
// //         try {
// //             const response = await apiRequest.post('/auth/register', {
// //                 email,
// //                 password,
// //                 username
// //             });

// //             if (response.data.success) {
// //                 const userData = {
// //                     id: response.data.data.id,
// //                     email: response.data.data.email,
// //                     username: response.data.data.username,
// //                     avatar: response.data.data.avatar || '',
// //                     phone: '',
// //                     bio: ''
// //                 };
// //                 setCurrentUser(userData);
// //                 localStorage.setItem("user", JSON.stringify(userData));
// //                 localStorage.setItem("token", response.data.token);
// //             }
// //             return response.data;
// //         } catch (error) {
// //             console.error("Registration error:", error);
// //             throw error;
// //         }
// //     };

// //     // Login with API
// //     const login = async (email, password) => {
// //         try {
// //             const res = await apiRequest.post("/auth/login", {
// //                 email,
// //                 password
// //             });
// //             if (res.data.success) {
// //                 localStorage.setItem('token', res.data.token);
// //                 setCurrentUser(res.data.data);
// //             }
// //             return res;
// //         } catch (error) {
// //             console.error("Login error:", error);
// //             throw error;
// //         }
// //     };

// //     // Update user
// //     const updateUser = async (userData) => {
// //         try {
// //             // Update local user state with all fields
// //             const updatedUser = {
// //                 ...currentUser,
// //                 ...userData,
// //             };

// //             setCurrentUser(updatedUser);
// //             localStorage.setItem("user", JSON.stringify(updatedUser));
// //             return updatedUser;
// //         } catch (error) {
// //             console.error("Error updating user:", error);
// //             throw error;
// //         }
// //     };

// //     // Logout
// //     const logout = async () => {
// //         try {
// //             await apiRequest.post("/auth/logout");
// //             localStorage.removeItem('token');
// //             setCurrentUser(null);
// //         } catch (error) {
// //             console.error("Logout error:", error);
// //         }
// //     };

// //     const value = {
// //         currentUser,
// //         register,
// //         login,
// //         logout,
// //         loginWithGoogle,
// //         updateUser,
// //         loading,
// //         isAdmin
// //     };

// //     return (
// //         <AuthContext.Provider value={value}>
// //             {children}
// //         </AuthContext.Provider>
// //     );
// // };

// import { createContext, useState, useEffect } from "react";
// import { apiRequest } from "../lib/apiRequest";
// import { app } from "../firbase/firebase.config";
// import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

// const auth = getAuth(app);

// export const AuthContext = createContext();

// export const AuthContextProvider = ({ children }) => {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const googleProvider = new GoogleAuthProvider();

//   // Google login
//   const loginWithGoogle = async () => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       const user = result.user;
//       console.log(user);
//       // Optionally, register/login the user in your API here
//     } catch (error) {
//       console.error("Google login error:", error);
//       throw error;
//     }
//   };

//   // Fetch user on initial load
//   useEffect(() => {
//     // const fetchUser = async () => {
//     //   try {
//     //     const token = localStorage.getItem("token");
//     //     if (!token) {
//     //       setCurrentUser(null);
//     //       setLoading(false);
//     //       return;
//     //     }

//     //     const res = await apiRequest.get("/users/me");
//     //     if (res.data.success) {
//     //       setCurrentUser(res.data.payload); // Use payload
//     //     }
//     //   } catch (error) {
//     //     console.error("Error fetching user:", error);
//     //     setCurrentUser(null);
//     //     localStorage.removeItem("token");
//     //     localStorage.removeItem("user");
//     //   } finally {
//     //     setLoading(false);
//     //   }
//     // };
//     const fetchUser = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) {
//           setCurrentUser(null);
//           setLoading(false);
//           return;
//         }

//         const user = JSON.parse(localStorage.getItem("user"));
//         const email = user?.email;
//         const res = await apiRequest.get(
//           `/authentication/user-profile/${email}`
//         );
//         if (res.data.success) {
//           setCurrentUser(res.data.payload);
//         }
//       } catch (error) {
//         console.error("Error fetching user:", error);
//         setCurrentUser(null);
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUser();
//   }, []);

//   const isAdmin = currentUser?.role === "admin";

//   // Register with dynamic endpoint based on role
//   const register = async (
//     email,
//     password,
//     username,
//     role = "user",
//     phone = ""
//   ) => {
//     try {
//       const allowedRoles = ["user", "seller", "admin"];
//       if (!allowedRoles.includes(role)) {
//         throw new Error("Invalid role provided");
//       }

//       const endpoint = `authentication/${role}-register`;

//       const payload = {
//         email,
//         password,
//         username,
//         role,
//       };

//       if (role !== "user") {
//         payload.phone = phone;
//       }

//       const response = await apiRequest.post(endpoint, payload);

//       if (response.data.success) {
//         const userData = {
//           id: response.data.payload._id,
//           email: response.data.payload.email,
//           username: response.data.payload.username,
//           role: response.data.payload.role,
//           status: response.data.payload.status,
//         };

//         setCurrentUser(userData);
//         localStorage.setItem("user", JSON.stringify(userData));
//         localStorage.setItem("token", response.data.payload.token);
//       }

//       return response.data;
//     } catch (error) {
//       console.error("Registration error:", error);
//       throw error;
//     }
//   };

//   // Login with API
//   const login = async (email, password) => {
//     try {
//       const res = await apiRequest.post("/authentication/login", {
//         email,
//         password,
//       });
//       if (res.data.success) {
//         const userData = {
//           id: res.data.payload._id,
//           email: res.data.payload.email,
//           username: res.data.payload.name, // Use name for login response
//           role: res.data.payload.role,
//           status: res.data.payload.status,
//         };

//         localStorage.setItem("token", res.data.payload.token);
//         localStorage.setItem("user", JSON.stringify(userData));
//         setCurrentUser(userData);
//       }
//       return res.data;
//     } catch (error) {
//       console.error("Login error:", error);
//       throw error;
//     }
//   };

//   // Update local user info
//   const updateUser = async (userData) => {
//     try {
//       const updatedUser = {
//         ...currentUser,
//         ...userData,
//       };
//       setCurrentUser(updatedUser);
//       localStorage.setItem("user", JSON.stringify(updatedUser));
//       return updatedUser;
//     } catch (error) {
//       console.error("Error updating user:", error);
//       throw error;
//     }
//   };

//   // Logout
//   const logout = async () => {
//     try {
//       await apiRequest.post("/authentication/logout");
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       setCurrentUser(null);
//     } catch (error) {
//       console.error("Logout error:", error);
//     }
//   };

//   const value = {
//     currentUser,
//     register,
//     login,
//     logout,
//     loginWithGoogle,
//     updateUser,
//     loading,
//     isAdmin,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };
import { createContext, useState, useEffect } from "react";
import { apiRequest } from "../lib/apiRequest";
import { app } from "../firbase/firebase.config";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { toast } from "react-hot-toast";

const auth = getAuth(app);

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const googleProvider = new GoogleAuthProvider();

  // Google login
  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const { email, displayName, uid } = user;

      // Call backend to register/login with Google
      const response = await apiRequest.post("/authentication/google-login", {
        email,
        username: displayName || email.split("@")[0],
        googleId: uid,
        role: "user", // Default role; adjust based on your logic
      });

      if (response.data.success) {
        const userData = {
          id: response.data.payload._id,
          email: response.data.payload.email,
          username: response.data.payload.username,
          role: response.data.payload.role,
          status: response.data.payload.status,
        };

        setCurrentUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", response.data.payload.token);
        return response.data;
      } else {
        throw new Error(response.data.message || "Google login failed");
      }
    } catch (error) {
      console.error("Google login error:", error);
      toast.error(error.message || "Failed to login with Google");
      throw error;
    }
  };

  // Fetch user on initial load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setCurrentUser(null);
          setLoading(false);
          return;
        }

        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.email) {
          throw new Error("Invalid user data in localStorage");
        }

        const res = await apiRequest.get(
          `/authentication/user-profile/${user.email}`
        );
        if (res.data.success) {
          setCurrentUser(res.data.payload);
        } else {
          throw new Error(res.data.message || "Failed to fetch user profile");
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        toast.error("Session expired. Please log in again.", {
          toastId: "session-error",
        });
        setCurrentUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const isAdmin = currentUser?.role === "admin";

  // Register with dynamic endpoint based on role
  const register = async (
    email,
    password,
    username,
    role = "user",
    phone = ""
  ) => {
    try {
      const allowedRoles = ["user", "seller", "admin"];
      if (!allowedRoles.includes(role)) {
        throw new Error("Invalid role provided");
      }

      const endpoint = `authentication/${role}-register`;

      const payload = {
        email,
        password,
        username,
        role,
      };

      if (role !== "user") {
        payload.phone = phone;
      }

      const response = await apiRequest.post(endpoint, payload);

      if (response.data.success) {
        const userData = {
          id: response.data.payload._id,
          email: response.data.payload.email,
          username: response.data.payload.username,
          role: response.data.payload.role,
          status: response.data.payload.status,
        };

        setCurrentUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", response.data.payload.token);
      }

      return response.data;
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.message || "Registration failed");
      throw error;
    }
  };

  // Login with API
  const login = async (email, password) => {
    try {
      const res = await apiRequest.post("/authentication/login", {
        email,
        password,
      });
      if (res?.data?.success) {
        const userData = {
          id: res?.data?.payload?._id,
          email: res?.data?.payload?.email,
          username: res?.data?.payload?.name,
          role: res?.data?.payload?.role,
          status: res?.data?.payload?.status,
        };

        localStorage.setItem("token", res.data.payload.token);
        localStorage.setItem("user", JSON.stringify(userData));
        setCurrentUser(userData);
      }
      return res.data;
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message || "Login failed");
      throw error;
    }
  };

  // Update local user info
  const updateUser = async (userData) => {
    try {
      const updatedUser = {
        ...currentUser,
        ...userData,
      };
      setCurrentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Failed to update user profile");
      throw error;
    }
  };

  // Logout
  const logout = async () => {
    try {
      const res = await apiRequest.post("authentication/logout");
      if (res.data.success) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setCurrentUser(null);
        toast.success("Logout Successfully");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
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
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
