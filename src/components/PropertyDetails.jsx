import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/property-details/${id}`
        );
        setProperty(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        toast.error("Failed to fetch property details");
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!property) return <div>Property not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Property Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
        <p className="text-gray-600">
          {property.address}, {property.city}
        </p>
        <p className="text-[#4C924D] text-2xl font-bold mt-2">
          ${property.price.toLocaleString()}
        </p>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="relative h-[400px]">
          <img
            src={property.images[activeImage]}
            alt={property.title}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {property.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`h-48 relative rounded-lg overflow-hidden ${
                activeImage === index ? "ring-2 ring-[#4C924D]" : ""
              }`}
            >
              <img
                src={image}
                alt={`View ${index.slice(0, 2)}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Property Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Property Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold">{property.bedrooms}</p>
                <p className="text-gray-600">Bedrooms</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold">{property.bathrooms}</p>
                <p className="text-gray-600">Bathrooms</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold">{property.size}</p>
                <p className="text-gray-600">Square Feet</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold capitalize">{property.property}</p>
                <p className="text-gray-600">Property Type</p>
              </div>
            </div>
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${property.latitude},${property.longitude}`}
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">Contact Agent</h3>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-[#4C924D] focus:border-[#4C924D]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-[#4C924D] focus:border-[#4C924D]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone
              </label>
              <input
                type="tel"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-[#4C924D] focus:border-[#4C924D]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows={4}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-[#4C924D] focus:border-[#4C924D]"
                defaultValue={`I am interested in ${property.address}, ${property.city}`}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#4C924D] text-white py-2 px-4 rounded-md hover:bg-[#3d7a3e] transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
