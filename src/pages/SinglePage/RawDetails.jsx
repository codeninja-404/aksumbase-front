import { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import Slider from "../../components/slider/Slider";
import Map from "../../components/map/Map";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

function RawDetails() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [saved, setSaved] = useState(false);
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                setLoading(true);
                const response = await apiRequest.get(`/posts/${id}`);
                if (response.data) {
                    setPost(response.data);
                    setSaved(response.data.isSaved || false);
                } else {
                    setError("Property not found");
                }
            } catch (err) {
                console.error("Error fetching property:", err);
                setError("Failed to load property details");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProperty();
        }
    }, [id]);

    const handleSave = async () => {
        if (!currentUser) {
            navigate("/login");
            return;
        }

        // Optimistic update
        setSaved((prev) => !prev);

        try {
            await apiRequest.post("/users/save", { postId: id });
        } catch (err) {
            console.log(err);
            setSaved((prev) => !prev); // Revert on error
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
                    <p className="text-gray-600">{error || "Property not found"}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="mt-4 px-4 py-2 bg-[#4C924D] text-white rounded-md hover:bg-[#3d7a3e]"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
            {/* Image Gallery Section */}
            <div className="flex gap-4 mb-8">
                {/* Main large image */}
                <div className="w-2/3">
                    <div className="relative h-[500px] rounded-lg overflow-hidden">
                        <Slider images={post.images} />
                        {/* <img
                            src={post.images[selectedImage]}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        /> */}
                    </div>
                </div>

                {/* Thumbnail column */}
                <div className="w-1/3 flex flex-col gap-4">
                    {post.images.map((image, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`relative h-[156px] rounded-lg overflow-hidden cursor-pointer transition-all ${selectedImage === index
                                ? 'ring-2 ring-[#4C924D]'
                                : 'hover:opacity-90'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`View ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column - Property Details */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            {/* Property Header */}
                            <div className="p-6 border-b border-gray-100">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h1 className="text-3xl font-bold text-[#416577]">{post.title}</h1>
                                        <div className="flex items-center mt-2 text-gray-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-[#4C924D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span>{post.address}</span>
                                        </div>
                                    </div>
                                    <div className="text-2xl font-bold text-[#4C924D]">
                                        ${post.price.toLocaleString()}
                                    </div>
                                </div>

                                {/* User Info */}
                                <div className="flex items-center mt-4 pt-4 border-t border-gray-100">
                                    <img
                                        src={post.user.avatar || "https://via.placeholder.com/40"}
                                        alt={post.user.username}
                                        className="h-10 w-10 rounded-full object-cover border-2 border-[#4C924D]"
                                    />
                                    <span className="ml-2 text-sm font-medium text-gray-700">{post.user.username}</span>
                                </div>
                            </div>

                            {/* Property Description */}
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-[#416577] mb-4">Descriptions</h2>
                                <div
                                    className="prose max-w-none text-gray-700"
                                    dangerouslySetInnerHTML={{
                                        __html: DOMPurify.sanitize(post.description || post.postDetail?.desc || 'No description available'),
                                    }}
                                ></div>
                            </div>

                            {/* Property Features */}
                            <div className="p-6 bg-gray-50 border-t border-gray-100">
                                <h2 className="text-xl font-semibold text-[#416577] mb-4">Property Features</h2>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* Size */}
                                    <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                        <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-500">Size</p>
                                            <p className="text-lg font-semibold text-gray-900">{post.size} sqft</p>
                                        </div>
                                    </div>

                                    {/* Total Bedrooms */}
                                    <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                        <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-500">Bedrooms</p>
                                                    <p className="text-lg font-semibold text-gray-900">{post.bedrooms} beds</p>
                                        </div>
                                    </div>

                                    {/* Total Bathrooms */}
                                    <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                        <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-500">Bathrooms</p>
                                            <p className="text-lg font-semibold text-gray-900">{post.bathrooms} bathroom</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Section */}
                            <div className="p-6 border-t border-gray-100">
                                <h2 className="text-xl font-semibold text-[#416577] mb-4">Location</h2>
                                <div className="h-80 rounded-lg overflow-hidden">
                                    <Map items={[post]} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Additional Info */}
                    <div className="lg:w-1/3">
                        {/* Action Buttons */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                            <div className="p-6">
                                <div className="space-y-3">
                                    <button
                                        className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#4C924D] hover:bg-[#3d7a3e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4C924D]"
                                    >
                                        <EnvelopeIcon className="h-5 w-5 mr-2" />
                                        Contact Agent
                                    </button>

                                    <button
                                        onClick={handleSave}
                                        className={`w-full flex items-center justify-center py-3 px-4 border border-[#E1C521] rounded-md shadow-sm text-sm font-medium ${saved ? 'bg-[#E1C521] text-white' : 'bg-white text-[#E1C521]'} hover:bg-[#E1C521]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E1C521]`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                        </svg>
                                        {saved ? "Saved" : "Save Property"}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Property Details */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-[#416577] mb-4">Property Details</h2>

                                <div className="space-y-4">
                                    {/* Utilities */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">Utilities</p>
                                            <p className="text-sm text-gray-500">
                                                {post.utilities === "owner" ? "Owner is responsible" : "Tenant is responsible"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Pet Policy */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">Pet Policy</p>
                                            <p className="text-sm text-gray-500">
                                                {post.pet === "allowed" ? "Pets Allowed" : "No Pets Allowed"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Income Policy */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">Income Policy</p>
                                            <p className="text-sm text-gray-500">{post.income}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Nearby Places */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-[#416577] mb-4">Nearby Places</h2>

                                <div className="space-y-4">
                                    {/* School */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">School</p>
                                            <p className="text-sm text-gray-500">
                                                {post.school > 999
                                                    ? (post.school / 1000).toFixed(1) + " km"
                                                    : post.school + " m"} away
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bus Stop */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M8 7H6a2 2 0 00-2 2v.93a2 2 0 00.93 1.93l1.07.8" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">Bus Stop</p>
                                            <p className="text-sm text-gray-500">{post.bus} m away</p>
                                        </div>
                                    </div>

                                    {/* Restaurant */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">Restaurant</p>
                                            <p className="text-sm text-gray-500">{post.restaurant} m away</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RawDetails;  