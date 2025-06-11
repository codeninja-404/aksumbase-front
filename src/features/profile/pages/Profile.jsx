// import { useState, useContext, useEffect } from 'react';
// import { AuthContext } from '../../../context/AuthContext';
// import { UserCircleIcon, PencilIcon, BuildingOfficeIcon, HomeIcon, HeartIcon, PhotoIcon } from '@heroicons/react/24/outline';
// import { apiRequest } from '../../../lib/apiRequest';
// import UploadWidget from '../../../components/uploadWidget/UploadWidget';
// import PropertyCard from '../../../components/PropertyCard';
// import { Link } from 'react-router-dom';

// const Profile = () => {
//   const { currentUser, updateUser } = useContext(AuthContext);
//   console.log("currentUser", currentUser);
//   const [avatar, setAvatar] = useState([]);

//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [formData, setFormData] = useState({
//     phone: currentUser?.phone || '',
//     bio: currentUser?.bio || '',
//   });
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(currentUser?.avatar || '');

//   const [userProperties, setUserProperties] = useState([]);
//   const [loadingProperties, setLoadingProperties] = useState(false);

//   useEffect(() => {
//     if (avatar.length > 0) {
//       setPreviewUrl(avatar[0]);
//     }
//   }, [avatar]);

//   useEffect(() => {
//     const fetchUserProperties = async () => {
//       if (!currentUser?.id) return;
//       setLoadingProperties(true);
//       try {
//         const res = await apiRequest.get(`/posts/user?userId=${encodeURIComponent(currentUser.id)}`);
//         setUserProperties(res.data.data || []);
//       } catch (err) {
//         setUserProperties([]);
//       } finally {
//         setLoadingProperties(false);
//       }
//     };
//     fetchUserProperties();
//   }, [currentUser?.id]);

//   const _handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setSelectedFile(file);
//       setPreviewUrl(URL.createObjectURL(file));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       if (!currentUser || !currentUser.id) {
//         setError('User information not found. Please try logging in again.');
//         return;
//       }

//       const formDataToSend = new FormData();
//       formDataToSend.append('phone', formData.phone);
//       formDataToSend.append('bio', formData.bio);
//       if (selectedFile) {
//         formDataToSend.append('avatar', selectedFile);
//       }

//       // First, update the custom fields in your backend
//       const res = await apiRequest.put(`/users/${currentUser.id}`, formDataToSend, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       if (res.data.success) {
//         // Update local state with ALL user data
//         const updatedUserData = {
//           ...currentUser,
//           ...res.data.data,
//           phone: formData.phone,
//           bio: formData.bio,
//           avatar: avatar[0]
//         };

//         // Update both context and localStorage
//         updateUser(updatedUserData);
//         localStorage.setItem('user', JSON.stringify(updatedUserData));

//         setIsEditing(false);
//       } else {
//         setError(res.data.message || 'Failed to update profile');
//       }
//     } catch (error) {
//       console.error('Profile update error:', error);
//       setError(error.response?.data?.message || 'Failed to update profile');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="bg-white shadow rounded-lg">
//           {/* Profile Header */}
//           <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-4">
//                 {previewUrl ? (
//                   <img
//                     src={previewUrl}
//                     alt="Profile"
//                     className="h-16 w-16 rounded-full object-cover"
//                   />
//                 ) : (
//                   <UserCircleIcon className="h-16 w-16 text-gray-400" />
//                 )}
//                 <div>
//                   <h1 className="text-2xl font-bold text-gray-900"> {currentUser?.displayName || currentUser?.username || currentUser?.email?.split('@')[0] || 'Guest User'}</h1>
//                   <p className="text-sm text-gray-500">{currentUser?.email}</p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setIsEditing(!isEditing)}
//                 className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//               >
//                 <PencilIcon className="h-4 w-4 mr-2" />
//                 {isEditing ? 'Cancel' : 'Edit Profile'}
//               </button>
//             </div>
//           </div>

//           {/* Profile Content */}
//           <div className="px-4 py-5 sm:p-6">
//             {isEditing ? (
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 {/* Profile Photo Upload */}
//                 <div className="flex items-center space-x-4">
//                   <div className="flex-shrink-0">
//                     {previewUrl ? (
//                       <img
//                         src={previewUrl}
//                         alt="Profile"
//                         className="h-20 w-20 rounded-full object-cover"
//                       />
//                     ) : (
//                       <UserCircleIcon className="h-20 w-20 text-gray-400" />
//                     )}
//                   </div>
//                   <div>
//                     <UploadWidget
//                       uwConfig={{
//                         multiple: true,
//                         cloudName: "johuruljoy",
//                         uploadPreset: "aksumbase_estate",
//                         folder: "posts",
//                       }}
//                       setState={setAvatar}
//                     />
//                     <p className="mt-1 text-sm text-gray-500">
//                       JPG, PNG or GIF (max. 2MB)
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//                   <div>
//                     <label htmlFor="username" className="block text-sm font-medium text-gray-700">
//                       Username
//                     </label>
//                     <input
//                       type="text"
//                       name="username"
//                       id="username"
//                       value={currentUser?.displayName || currentUser?.username || currentUser?.email?.split('@')[0] || 'Guest User'}
//                       disabled
//                       className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50 text-gray-500 sm:text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                       Email
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       id="email"
//                       value={currentUser?.email}
//                       disabled
//                       className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50 text-gray-500 sm:text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
//                       Phone
//                     </label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       id="phone"
//                       value={formData.phone}
//                       onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                       className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
//                       Bio
//                     </label>
//                     <textarea
//                       name="bio"
//                       id="bio"
//                       rows={3}
//                       value={formData.bio}
//                       onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
//                       className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                     />
//                   </div>
//                 </div>

//                 {error && (
//                   <div className="text-red-500 text-sm text-center">
//                     {error}
//                   </div>
//                 )}

//                 <div className="flex justify-end">
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
//                   >
//                     {loading ? 'Saving...' : 'Save Changes'}
//                   </button>
//                 </div>
//               </form>
//             ) : (
//               <div className="space-y-6">
//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-500">Username</h3>
//                     <p className="mt-1 text-sm text-gray-900"> {currentUser?.displayName || currentUser?.username || currentUser?.email?.split('@')[0] || 'Guest User'}</p>
//                   </div>
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-500">Email</h3>
//                     <p className="mt-1 text-sm text-gray-900">{currentUser?.email}</p>
//                   </div>
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-500">Phone</h3>
//                     <p className="mt-1 text-sm text-gray-900">{formData?.phone || 'Not provided'}</p>
//                   </div>
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-500">Bio</h3>
//                     <p className="mt-1 text-sm text-gray-900">{formData?.bio || 'No bio provided'}</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Activity Section */}
//           <div className="px-4 py-5 sm:px-6 border-t border-gray-200">
//             <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
//             <div className="mt-4 space-y-4">
//               <div className="flex items-center space-x-4">
//                 <BuildingOfficeIcon className="h-6 w-6 text-gray-400" />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Viewed Property</p>
//                   <p className="text-sm text-gray-500">3 days ago</p>
//                 </div>
//               </div>
//               <div className="flex items-center space-x-4">
//                 <HeartIcon className="h-6 w-6 text-gray-400" />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Saved Property</p>
//                   <p className="text-sm text-gray-500">1 week ago</p>
//                 </div>
//               </div>
//               <div className="flex items-center space-x-4">
//                 <HomeIcon className="h-6 w-6 text-gray-400" />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Listed Property</p>
//                   <p className="text-sm text-gray-500">2 weeks ago</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* User's Properties Section */}
//           <div className="px-4 py-5 sm:px-6 border-t border-gray-200">
//             <h2 className="text-lg font-medium text-gray-900 mb-4">Your Properties</h2>
//             {loadingProperties ? (
//               <div className="text-gray-500">Loading your properties...</div>
//             ) : userProperties.length === 0 ? (
//               <div className="text-gray-500">You have not listed any properties yet.</div>
//             ) : (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 {userProperties.map(property => (
//                   <div key={property.id} className="relative group">
//                     <Link to={`/property/${property.id}`}>
//                       <PropertyCard property={property} />
//                     </Link>
//                     <Link
//                       to={`/edit-property/${property.id}`}
//                       className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition"
//                       title="Edit Property"
//                     >
//                       Edit
//                     </Link>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import {
  UserCircleIcon,
  PencilIcon,
  BuildingOfficeIcon,
  HomeIcon,
  HeartIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import UploadWidget from "../../../components/uploadWidget/UploadWidget";
import PropertyCard from "../../../components/PropertyCard";
import { Link } from "react-router-dom";

const Profile = () => {
  const { currentUser, updateUser } = useContext(AuthContext);
  const [avatar, setAvatar] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    phone: currentUser?.phone || "",
    bio: currentUser?.bio || "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(currentUser?.avatar || "");
  const [userProperties, setUserProperties] = useState([]);
  const [loadingProperties, setLoadingProperties] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [modalPackage, setModalPackage] = useState(null);

  // Static package data
  const [packages] = useState({
    rolePackages: [
      {
        id: "homeowner_plus",
        name: "Homeowner Plus",
        price: 29.99,
        duration: 30,
        features: [
          "Unlimited photos",
          "Featured listings",
          "Premium selling guides",
        ],
        role: "homeowner_plus",
      },
      {
        id: "agent_pro",
        name: "Agent Pro",
        price: 49.99,
        duration: 30,
        features: [
          "Unlimited listings",
          "Highlighted profile",
          "Market reports",
        ],
        role: "agent_pro",
      },
      {
        id: "basic_user",
        name: "Basic User",
        price: 0,
        duration: null,
        features: ["Save homes", "Price alerts"],
        role: "user",
      },
    ],
    adPackages: [
      {
        id: "listing_boost",
        name: "Listing Boost",
        price: 19.99,
        duration: 7,
        features: ["Top search placement", "Sponsored badge on listings"],
      },
      {
        id: "profile_boost",
        name: "Profile Boost",
        price: 14.99,
        duration: 7,
        features: ["Highlighted in Agent Finder", "Sponsored badge on profile"],
      },
      {
        id: "combo_boost",
        name: "Combo Boost",
        price: 29.99,
        duration: 7,
        features: ["Listing & profile boost", "Maximum visibility"],
      },
    ],
  });

  // Static purchased packages for testing, including expired ones
  const [purchasedPackages, setPurchasedPackages] = useState([
    {
      id: "homeowner_plus",
      name: "Homeowner Plus",
      type: "role",
      isPaused: false,
      isActive: true,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "listing_boost",
      name: "Listing Boost",
      type: "advertisement",
      isPaused: false,
      isActive: true,
      expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "agent_pro",
      name: "Agent Pro",
      type: "role",
      isPaused: false,
      isActive: false,
      expiryDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // Expired
    },
    {
      id: "profile_boost",
      name: "Profile Boost",
      type: "advertisement",
      isPaused: true,
      isActive: false,
      expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]);

  // Purchase history log
  const [purchaseHistory, setPurchaseHistory] = useState([
    {
      id: "hist1",
      action: "Purchased Homeowner Plus",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "hist2",
      action: "Purchased Listing Boost",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "hist3",
      action: "Purchased Agent Pro",
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "hist4",
      action: "Purchased Profile Boost",
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]);

  const [loadingPackage, setLoadingPackage] = useState(false);

  // Countdown timer for expiry
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    if (avatar.length > 0) {
      setPreviewUrl(avatar[0]);
    }
  }, [avatar]);

  useEffect(() => {
    // Mock user properties for testing
    const mockProperties = [
      { id: "1", title: "Cozy Apartment", price: 250000, location: "Downtown" },
      { id: "2", title: "Suburban House", price: 450000, location: "Suburbs" },
    ];
    setUserProperties(mockProperties);
  }, []);

  // Update countdown timers
  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = {};
      purchasedPackages.forEach((pkg) => {
        const expiry = new Date(pkg.expiryDate);
        const now = new Date();
        const diff = expiry - now;
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor(
            (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          );
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          newTimeLeft[pkg.id] = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        } else {
          newTimeLeft[pkg.id] = "Expired";
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [purchasedPackages]);

  const _handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!currentUser || !currentUser.id) {
        setError("User information not found. Please try logging in again.");
        return;
      }

      const formDataToSend = new FormData();
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("bio", formData.bio);
      if (selectedFile) {
        formDataToSend.append("avatar", selectedFile);
      }

      // Simulate API call
      const res = { data: { success: true, data: {} } };

      if (res.data.success) {
        const updatedUserData = {
          ...currentUser,
          phone: formData.phone,
          bio: formData.bio,
          avatar: avatar?.[0] || currentUser.avatar,
        };

        updateUser(updatedUserData);
        localStorage.setItem("user", JSON.stringify(updatedUserData));

        setIsEditing(false);
      } else {
        setError("Failed to update profile");
      }
    } catch (error) {
      console.error("Profile update error:", error);
      setError("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePurchasePackage = (pkg) => {
    setLoadingPackage(true);
    setError("");

    setTimeout(() => {
      // Simulate random failure (10% chance)
      if (Math.random() < 0.1) {
        setError("Purchase failed due to payment issue.");
        setLoadingPackage(false);
        return;
      }

      const isAlreadyPurchased = purchasedPackages.some((p) => p.id === pkg.id);

      if (!isAlreadyPurchased) {
        // Deactivate other packages of the same type
        const updatedPackages = purchasedPackages.map((p) => ({
          ...p,
          isActive:
            p.type === (pkg.role ? "role" : "advertisement")
              ? false
              : p.isActive,
        }));

        // Add new package
        const newPackage = {
          id: pkg.id,
          name: pkg.name,
          type: pkg.role ? "role" : "advertisement",
          isPaused: false,
          isActive: true,
          expiryDate: new Date(
            Date.now() + pkg.duration * 24 * 60 * 60 * 1000
          ).toISOString(),
        };

        // Update user role for role-based packages
        if (pkg.role) {
          const updatedUser = { ...currentUser, role: pkg.role };
          updateUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }

        setPurchasedPackages([...updatedPackages, newPackage]);
        setPurchaseHistory([
          ...purchaseHistory,
          {
            id: `hist${Date.now()}`,
            action: `Purchased ${pkg.name}`,
            timestamp: new Date().toISOString(),
          },
        ]);
      } else {
        // Toggle active state for already purchased package
        const updatedPackages = purchasedPackages.map((p) => ({
          ...p,
          isActive:
            p.type === (pkg.role ? "role" : "advertisement")
              ? p.id === pkg.id
              : p.isActive,
        }));
        setPurchasedPackages(updatedPackages);

        // Update user role if activating a role-based package
        if (pkg.role) {
          const updatedUser = { ...currentUser, role: pkg.role };
          updateUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }

        setPurchaseHistory([
          ...purchaseHistory,
          {
            id: `hist${Date.now()}`,
            action: `Activated ${pkg.name}`,
            timestamp: new Date().toISOString(),
          },
        ]);
      }

      setLoadingPackage(false);
      setModalPackage(null);
    }, 1000);
  };

  const handleRenewPackage = (pkg) => {
    setLoadingPackage(true);
    setError("");

    setTimeout(() => {
      const updatedPackages = purchasedPackages.map((p) =>
        p.id === pkg.id
          ? {
              ...p,
              expiryDate: new Date(
                new Date(p.expiryDate).getTime() +
                  packages[
                    p.type === "role" ? "rolePackages" : "adPackages"
                  ].find((pk) => pk.id === p.id).duration *
                    24 *
                    60 *
                    60 *
                    1000
              ).toISOString(),
            }
          : p
      );
      setPurchasedPackages(updatedPackages);
      setPurchaseHistory([
        ...purchaseHistory,
        {
          id: `hist${Date.now()}`,
          action: `Renewed ${pkg.name}`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setLoadingPackage(false);
    }, 1000);
  };

  const handleCancelPackage = (pkg) => {
    setLoadingPackage(true);
    setError("");

    setTimeout(() => {
      const updatedPackages = purchasedPackages.filter((p) => p.id !== pkg.id);
      setPurchasedPackages(updatedPackages);
      setPurchaseHistory([
        ...purchaseHistory,
        {
          id: `hist${Date.now()}`,
          action: `Cancelled ${pkg.name}`,
          timestamp: new Date().toISOString(),
        },
      ]);

      // Reset role to 'user' if cancelling active role package
      if (pkg.type === "role" && pkg.isActive) {
        const updatedUser = { ...currentUser, role: "user" };
        updateUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }

      setLoadingPackage(false);
    }, 1000);
  };

  const handleTogglePackage = (pkg) => {
    setLoadingPackage(true);
    setError("");

    setTimeout(() => {
      const updatedPackages = purchasedPackages.map((p) =>
        p.id === pkg.id ? { ...p, isPaused: !p.isPaused } : p
      );
      setPurchasedPackages(updatedPackages);
      setPurchaseHistory([
        ...purchaseHistory,
        {
          id: `hist${Date.now()}`,
          action: `${pkg.isPaused ? "Resumed" : "Paused"} ${pkg.name}`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setLoadingPackage(false);
    }, 1000);
  };

  const handleToggleAllPackages = () => {
    setLoadingPackage(true);
    setError("");

    setTimeout(() => {
      const areAllPaused = purchasedPackages.every(
        (pkg) => pkg.isPaused || new Date(pkg.expiryDate) < new Date()
      );
      const updatedPackages = purchasedPackages.map((pkg) => ({
        ...pkg,
        isPaused:
          new Date(pkg.expiryDate) >= new Date() ? !areAllPaused : pkg.isPaused,
      }));
      setPurchasedPackages(updatedPackages);
      setPurchaseHistory([
        ...purchaseHistory,
        {
          id: `hist${Date.now()}`,
          action: areAllPaused ? "Resumed all packages" : "Paused all packages",
          timestamp: new Date().toISOString(),
        },
      ]);
      setLoadingPackage(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          {/* Tabs Navigation */}
          <div className="border-b border-gray-200">
            <nav
              className="-mb-px flex space-x-8 px-4 sm:px-6"
              aria-label="Tabs"
            >
              <button
                onClick={() => setActiveTab("profile")}
                className={`${
                  activeTab === "profile"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("packages")}
                className={`${
                  activeTab === "packages"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Packages
              </button>
            </nav>
          </div>

          {activeTab === "profile" && (
            <>
              {/* Profile Header */}
              <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Profile"
                        className="h-16 w-16 rounded-full object-cover"
                      />
                    ) : (
                      <UserCircleIcon className="h-16 w-16 text-gray-400" />
                    )}
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">
                        {currentUser?.displayName ||
                          currentUser?.username ||
                          currentUser?.email?.split("@")[0] ||
                          "Guest User"}
                      </h1>
                      <p className="text-sm text-gray-500">
                        {currentUser?.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <PencilIcon className="h-4 w-4 mr-2" />
                    {isEditing ? "Cancel" : "Edit Profile"}
                  </button>
                </div>
              </div>

              {/* Profile Content */}
              <div className="px-4 py-5 sm:p-6">
                {isEditing ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {previewUrl ? (
                          <img
                            src={previewUrl}
                            alt="Profile"
                            className="h-20 w-20 rounded-full object-cover"
                          />
                        ) : (
                          <UserCircleIcon className="h-20 w-20 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <UploadWidget
                          uwConfig={{
                            multiple: true,
                            cloudName: "johuruljoy",
                            uploadPreset: "aksumbase_estate",
                            folder: "posts",
                          }}
                          setState={setAvatar}
                        />
                        <p className="mt-1 text-sm text-gray-500">
                          JPG, PNG or GIF (max. 2MB)
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="username"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Username
                        </label>
                        <input
                          type="text"
                          name="username"
                          id="username"
                          value={
                            currentUser?.displayName ||
                            currentUser?.username ||
                            currentUser?.email?.split("@")[0] ||
                            "Guest User"
                          }
                          disabled
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50 text-gray-500 sm:text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          value={currentUser?.email}
                          disabled
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50 text-gray-500 sm:text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="bio"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Bio
                        </label>
                        <textarea
                          name="bio"
                          id="bio"
                          rows={3}
                          value={formData.bio}
                          onChange={(e) =>
                            setFormData({ ...formData, bio: e.target.value })
                          }
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="text-red-500 text-sm text-center">
                        {error}
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                      >
                        {loading ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">
                          Username
                        </h3>
                        <p className="mt-1 text-sm text-gray-900">
                          {currentUser?.displayName ||
                            currentUser?.username ||
                            currentUser?.email?.split("@")[0] ||
                            "Guest User"}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">
                          Email
                        </h3>
                        <p className="mt-1 text-sm text-gray-900">
                          {currentUser?.email}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">
                          Phone
                        </h3>
                        <p className="mt-1 text-sm text-gray-900">
                          {formData?.phone || "Not provided"}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">
                          Bio
                        </h3>
                        <p className="mt-1 text-sm text-gray-900">
                          {formData?.bio || "No bio provided"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Activity Section */}
              <div className="px-4 py-5 sm:px-6 border-t border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">
                  Recent Activity
                </h2>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center space-x-4">
                    <BuildingOfficeIcon className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Viewed Property
                      </p>
                      <p className="text-sm text-gray-500">3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <HeartIcon className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Saved Property
                      </p>
                      <p className="text-sm text-gray-500">1 week ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <HomeIcon className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Listed Property
                      </p>
                      <p className="text-sm text-gray-500">2 weeks ago</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* User's Properties Section */}
              <div className="px-4 py-5 sm:px-6 border-t border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Your Properties
                </h2>
                {loadingProperties ? (
                  <div className="text-gray-500">
                    Loading your properties...
                  </div>
                ) : userProperties.length === 0 ? (
                  <div className="text-gray-500">
                    You have not listed any properties yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {userProperties.map((property) => (
                      <div key={property.id} className="relative group">
                        <Link to={`/property/${property.id}`}>
                          <PropertyCard property={property} />
                        </Link>
                        <Link
                          to={`/edit-property/${property.id}`}
                          className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition"
                          title="Edit Property"
                        >
                          Edit
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === "packages" && (
            <div className="px-4 py-5 sm:p-6">
              {error && (
                <div className="mb-4 text-red-500 text-sm text-center">
                  {error}
                </div>
              )}

              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Your Purchased Packages
              </h2>
              {purchasedPackages.length > 0 ? (
                <>
                  <div className="mb-4">
                    <button
                      onClick={handleToggleAllPackages}
                      disabled={loadingPackage}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    >
                      {loadingPackage
                        ? "Processing..."
                        : purchasedPackages.every(
                            (pkg) =>
                              pkg.isPaused ||
                              new Date(pkg.expiryDate) < new Date()
                          )
                        ? "Resume All Packages"
                        : "Pause All Packages"}
                    </button>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">
                    Role Packages
                  </h3>
                  {purchasedPackages.filter((pkg) => pkg.type === "role")
                    .length > 0 ? (
                    <div className="mb-8 bg-gray-50 p-4 rounded-lg">
                      {purchasedPackages
                        .filter((pkg) => pkg.type === "role")
                        .map((pkg) => (
                          <div
                            key={pkg.id}
                            className="mb-4 border-b border-gray-200 pb-4 last:border-b-0 flex items-center justify-between"
                          >
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 flex items-center">
                                {pkg.name}
                                {pkg.isActive &&
                                  !pkg.isPaused &&
                                  new Date(pkg.expiryDate) >= new Date() && (
                                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                      Active
                                    </span>
                                  )}
                                {pkg.isPaused &&
                                  new Date(pkg.expiryDate) >= new Date() && (
                                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                      Paused
                                    </span>
                                  )}
                                {new Date(pkg.expiryDate) < new Date() && (
                                  <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    Expired
                                  </span>
                                )}
                              </h4>
                              <p className="text-sm text-gray-500">
                                Status:{" "}
                                {new Date(pkg.expiryDate) < new Date()
                                  ? "Expired"
                                  : pkg.isPaused
                                  ? "Paused"
                                  : pkg.isActive
                                  ? "Active"
                                  : "Inactive"}
                              </p>
                              <p className="text-sm text-gray-500">
                                Expires:{" "}
                                {new Date(pkg.expiryDate).toLocaleDateString()}{" "}
                                ({timeLeft[pkg.id] || "Calculating..."})
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              {new Date(pkg.expiryDate) >= new Date() && (
                                <>
                                  {!pkg.isPaused && (
                                    <button
                                      onClick={() =>
                                        handlePurchasePackage(
                                          packages.rolePackages.find(
                                            (p) => p.id === pkg.id
                                          )
                                        )
                                      }
                                      disabled={loadingPackage || pkg.isActive}
                                      className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
                                    >
                                      {loadingPackage
                                        ? "Processing..."
                                        : "Activate"}
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleTogglePackage(pkg)}
                                    disabled={loadingPackage}
                                    className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400"
                                  >
                                    {loadingPackage
                                      ? "Processing..."
                                      : pkg.isPaused
                                      ? "Resume"
                                      : "Pause"}
                                  </button>
                                  <button
                                    onClick={() => handleRenewPackage(pkg)}
                                    disabled={loadingPackage}
                                    className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400"
                                  >
                                    {loadingPackage ? "Processing..." : "Renew"}
                                  </button>
                                  <button
                                    onClick={() => handleCancelPackage(pkg)}
                                    disabled={loadingPackage}
                                    className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:bg-gray-400"
                                  >
                                    {loadingPackage
                                      ? "Processing..."
                                      : "Cancel"}
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="text-gray-500 mb-8">
                      No role packages purchased.
                    </div>
                  )}

                  <h3 className="text-sm font-medium text-gray-900 mb-2">
                    Advertisement Packages
                  </h3>
                  {purchasedPackages.filter(
                    (pkg) => pkg.type === "advertisement"
                  ).length > 0 ? (
                    <div className="mb-8 bg-gray-50 p-4 rounded-lg">
                      {purchasedPackages
                        .filter((pkg) => pkg.type === "advertisement")
                        .map((pkg) => (
                          <div
                            key={pkg.id}
                            className="mb-4 border-b border-gray-200 pb-4 last:border-b-0 flex items-center justify-between"
                          >
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 flex items-center">
                                {pkg.name}
                                {pkg.isActive &&
                                  !pkg.isPaused &&
                                  new Date(pkg.expiryDate) >= new Date() && (
                                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                      Active
                                    </span>
                                  )}
                                {pkg.isPaused &&
                                  new Date(pkg.expiryDate) >= new Date() && (
                                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                      Paused
                                    </span>
                                  )}
                                {new Date(pkg.expiryDate) < new Date() && (
                                  <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    Expired
                                  </span>
                                )}
                              </h4>
                              <p className="text-sm text-gray-500">
                                Status:{" "}
                                {new Date(pkg.expiryDate) < new Date()
                                  ? "Expired"
                                  : pkg.isPaused
                                  ? "Paused"
                                  : pkg.isActive
                                  ? "Active"
                                  : "Inactive"}
                              </p>
                              <p className="text-sm text-gray-500">
                                Expires:{" "}
                                {new Date(pkg.expiryDate).toLocaleDateString()}{" "}
                                ({timeLeft[pkg.id] || "Calculating..."})
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              {new Date(pkg.expiryDate) >= new Date() && (
                                <>
                                  {!pkg.isPaused && (
                                    <button
                                      onClick={() =>
                                        handlePurchasePackage(
                                          packages.adPackages.find(
                                            (p) => p.id === pkg.id
                                          )
                                        )
                                      }
                                      disabled={loadingPackage || pkg.isActive}
                                      className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
                                    >
                                      {loadingPackage
                                        ? "Processing..."
                                        : "Activate"}
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleTogglePackage(pkg)}
                                    disabled={loadingPackage}
                                    className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400"
                                  >
                                    {loadingPackage
                                      ? "Processing..."
                                      : pkg.isPaused
                                      ? "Resume"
                                      : "Pause"}
                                  </button>
                                  <button
                                    onClick={() => handleRenewPackage(pkg)}
                                    disabled={loadingPackage}
                                    className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400"
                                  >
                                    {loadingPackage ? "Processing..." : "Renew"}
                                  </button>
                                  <button
                                    onClick={() => handleCancelPackage(pkg)}
                                    disabled={loadingPackage}
                                    className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:bg-gray-400"
                                  >
                                    {loadingPackage
                                      ? "Processing..."
                                      : "Cancel"}
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="text-gray-500 mb-8">
                      No advertisement packages purchased.
                    </div>
                  )}
                </>
              ) : (
                <div className="text-gray-500 mb-8">No packages purchased.</div>
              )}

              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Purchase History
              </h2>
              <div className="mb-8 bg-gray-50 p-4 rounded-lg">
                {purchaseHistory.length > 0 ? (
                  <ul className="space-y-2">
                    {purchaseHistory.map((entry) => (
                      <li key={entry.id} className="text-sm text-gray-600">
                        {entry.action} -{" "}
                        {new Date(entry.timestamp).toLocaleString()}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-gray-500">
                    No purchase history available.
                  </div>
                )}
              </div>

              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Available Role Packages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {packages.rolePackages.map((pkg) => (
                  <div key={pkg.id} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-900">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-gray-500">${pkg.price}/month</p>
                    <ul className="mt-2 text-sm text-gray-500">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                    <div className="mt-4 flex space-x-2">
                      <button
                        onClick={() => setModalPackage(pkg)}
                        className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handlePurchasePackage(pkg)}
                        disabled={loadingPackage}
                        className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
                      >
                        {loadingPackage ? "Processing..." : "Purchase"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Available Advertisement Packages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {packages.adPackages.map((pkg) => (
                  <div key={pkg.id} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-900">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      ${pkg.price}/{pkg.duration} days
                    </p>
                    <ul className="mt-2 text-sm text-gray-500">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                    <div className="mt-4 flex space-x-2">
                      <button
                        onClick={() => setModalPackage(pkg)}
                        className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handlePurchasePackage(pkg)}
                        disabled={loadingPackage}
                        className="inline-flex items-center px-3 py-1 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
                      >
                        {loadingPackage ? "Processing..." : "Purchase"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Package Details Modal */}
              {modalPackage && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-6 max-w-md w-full">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      {modalPackage.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      Price: ${modalPackage.price}
                      {modalPackage.duration
                        ? ` / ${modalPackage.duration} days`
                        : "/month"}
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      Duration: {modalPackage.duration || "Unlimited"} days
                    </p>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">
                      Features:
                    </h4>
                    <ul className="text-sm text-gray-500 mb-4">
                      {modalPackage.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <InformationCircleIcon className="h-4 w-4 text-blue-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => setModalPackage(null)}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                      >
                        Close
                      </button>
                      <button
                        onClick={() => handlePurchasePackage(modalPackage)}
                        disabled={loadingPackage}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
                      >
                        {loadingPackage ? "Processing..." : "Purchase"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
