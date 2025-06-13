import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import {
  UserCircleIcon,
  PencilIcon,
  BuildingOfficeIcon,
  HomeIcon,
  HeartIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";
import { apiRequest } from "../../../lib/apiRequest";
import UploadWidget from "../../../components/uploadWidget/UploadWidget";
import PropertyCard from "../../../components/PropertyCard";
import { Link } from "react-router-dom";

const Profile = () => {
  const { currentUser, updateUser } = useContext(AuthContext);
  console.log("currentUser", currentUser);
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

  console.log(currentUser, "sdfsdfs dsfds");

  useEffect(() => {
    if (avatar.length > 0) {
      setPreviewUrl(avatar[0]);
    }
  }, [avatar]);

  useEffect(() => {
    const fetchUserProperties = async () => {
      if (!currentUser?.id) return;
      setLoadingProperties(true);
      try {
        const res = await apiRequest.get(
          `/posts/user?userId=${encodeURIComponent(currentUser.id)}`
        );
        setUserProperties(res.data.data || []);
      } catch (err) {
        setUserProperties([]);
      } finally {
        setLoadingProperties(false);
      }
    };
    fetchUserProperties();
  }, [currentUser?.id]);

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
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("bio", formData.bio);
      if (selectedFile) {
        formDataToSend.append("avatar", selectedFile);
      }

      // First, update the custom fields in your backend
      const res = await apiRequest.put(
        `/authentication/update-profile`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        // Update local state with ALL user data
        const updatedUserData = {
          ...currentUser,
          ...res.data.data,
          phone: formData.phone,
          bio: formData.bio,
          avatar: avatar[0],
        };

        // Update both context and localStorage
        updateUser(updatedUserData);
        localStorage.setItem("user", JSON.stringify(updatedUserData));

        setIsEditing(false);
      } else {
        setError(res.data.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Profile update error:", error);
      setError(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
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
                    {" "}
                    {currentUser?.displayName ||
                      currentUser?.username ||
                      currentUser?.email?.split("@")[0] ||
                      "Guest User"}
                  </h1>
                  <p className="text-sm text-gray-500">{currentUser?.email}</p>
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
                {/* Profile Photo Upload */}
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
                      {" "}
                      {currentUser?.displayName ||
                        currentUser?.username ||
                        currentUser?.email?.split("@")[0] ||
                        "Guest User"}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Email</h3>
                    <p className="mt-1 text-sm text-gray-900">
                      {currentUser?.email}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Phone</h3>
                    <p className="mt-1 text-sm text-gray-900">
                      {formData?.phone || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Bio</h3>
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
              <div className="text-gray-500">Loading your properties...</div>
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
        </div>
      </div>
    </div>
  );
};

export default Profile;
