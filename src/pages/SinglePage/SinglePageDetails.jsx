
import { useState, useContext, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import DOMPurify from "dompurify"
import { AuthContext } from "../../context/AuthContext"
import { apiRequest } from "../../lib/apiRequest"
import Slider from "../../components/slider/Slider"
import Map from "../../components/map/Map"
import { toast } from "react-hot-toast"
import { Button, Modal, Form, Input } from "antd"
const { TextArea } = Input

function SinglePageDetails() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isSaved, setIsSaved] = useState(false)
  const [bookmarkLoading, setBookmarkLoading] = useState(false)
  const { currentUser } = useContext(AuthContext)
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(0)

  // Modal states
  const [isTourModalOpen, setIsTourModalOpen] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [tourStep, setTourStep] = useState(1)
  const [form] = Form.useForm()

  // Form states
  const [tourForm, setTourForm] = useState({
    name: "",
    phone: "",
    message: "tour this property",
    selectedTimes: [],
  })

  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    message: "I am interested in this property",
  })

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true)
        const response = await apiRequest.get(`/property-details/${slug}`)
        if (response.data && response.data.success) {
          setPost({
            ...response.data.data,
            user: {
              username: response.data.data.userName || "Property Agent",
              avatar: response.data.data.userAvatar || "https://via.placeholder.com/40",
              email: response.data.data.userEmail || "",
            },
            post: {
              utilities: response.data.data.utilities,
              pet: response.data.data.pet,
              income: response.data.data.income,
              school: response.data.data.school,
              bus: response.data.data.bus,
              restaurant: response.data.data.restaurant,
            },
            isSaved: false,
          })
          const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
          setIsSaved(bookmarks.includes(response.data.data.id))
        } else {
          setError("Property not found")
        }
      } catch (err) {
        console.error("Error fetching property:", err)
        setError("Failed to load property details")
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchProperty()
    } else {
      setError("Invalid property ID")
      setLoading(false)
    }
  }, [slug])

  const handleSave = async (e) => {
    e.preventDefault()

    if (!currentUser?.id) {
      toast.error("Please login or sign up")
      return
    }

    if (!post?.id) {
      toast.error("Invalid property")
      return
    }

    setBookmarkLoading(true)
    try {
      const payload = { userId: currentUser.id, propertyId: post.id }
      let response
      const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")

      if (!isSaved) {
        response = await apiRequest.post("/property/bookmark", payload)
        if (response.data.success) {
          localStorage.setItem("bookmarks", JSON.stringify([...bookmarks, post.id]))
          setIsSaved(true)
          toast.success("Property saved!")
        } else {
          throw new Error("Failed to add bookmark")
        }
      } else {
        response = await apiRequest.put("/property/bookmark", payload)
        if (response.data.success) {
          localStorage.setItem("bookmarks", JSON.stringify(bookmarks.filter((bookmarkId) => bookmarkId !== post.id)))
          setIsSaved(false)
          toast.success("Property removed from saved!")
        } else {
          throw new Error("Failed to remove bookmark")
        }
      }
    } catch (err) {
      console.error("Error handling bookmark:", err)
      toast.error(`Failed to ${isSaved ? "remove" : "add"} bookmark`)
    } finally {
      setBookmarkLoading(false)
    }
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    if (!currentUser) {
      navigate("/login")
      return
    }

    const formData = new FormData(e.target)
    try {
      const payload = {
        name: formData.get("name"),
        phone: formData.get("phone") || formData.get("email"), // fallback to email if no phone
        message: formData.get("message"),
        propertyId: post.id,
      }

      await apiRequest.post("/property/contact-user", payload)
      toast.success("Message sent successfully!")
      e.target.reset()
    } catch (err) {
      console.error("Error sending message:", err)
      toast.error("Failed to send message")
    }
  }

  const handleTourSubmit = async () => {
    if (tourStep === 1) {
      if (tourForm.selectedTimes.length === 0) {
        toast.error("Please select at least one tour time")
        return
      }
      setTourStep(2)
      return
    }

    if (!tourForm.name || !tourForm.phone) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      // Convert selected times to the required format
      const tourTimes = tourForm.selectedTimes.map((timeStr) => {
        const [date, time] = timeStr.split(" ")
        return { date, time }
      })

      const payload = {
        name: tourForm.name,
        phone: tourForm.phone,
        message: tourForm.message,
        tourTimes,
        propertyId: post.id,
      }

      await apiRequest.post("/property/tour-request", payload)
      toast.success("Tour request submitted successfully!")
      setIsTourModalOpen(false)
      setTourStep(1)
      setTourForm({
        name: "",
        phone: "",
        message: "tour this property",
        selectedTimes: [],
      })
    } catch (err) {
      console.error("Error submitting tour request:", err)
      toast.error("Failed to submit tour request")
    }
  }

  const handleModalContactSubmit = async () => {
    if (!contactForm.name || !contactForm.phone) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const payload = {
        name: contactForm.name,
        phone: contactForm.phone,
        message: contactForm.message,
        propertyId: post.id,
      }

      await apiRequest.post("/property/contact-user", payload)
      toast.success("Message sent successfully!")
      setIsContactModalOpen(false)
      setContactForm({
        name: "",
        phone: "",
        message: "I am interested in this property",
      })
    } catch (err) {
      console.error("Error sending message:", err)
      toast.error("Failed to send message")
    }
  }

  const handleTimeSelection = (time) => {
    setTourForm((prev) => ({
      ...prev,
      selectedTimes: [time], // Only allow one selection
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
      </div>
    )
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
    )
  }

  const propertyImages =
    Array.isArray(post.images) && post.images.length > 0
      ? post.images.map((img) => (typeof img === "string" ? img : img.url))
      : ["https://via.placeholder.com/800x500?text=No+Image+Available"]

  const tourOptions = [
    { value: "2025-06-23 11:00 AM", label: "Mon, Jun 23, 11:00 AM" },
    { value: "2025-06-23 12:00 PM", label: "Mon, Jun 23, 12:00 PM" },
    { value: "2025-06-24 11:00 AM", label: "Tue, Jun 24, 11:00 AM" },
    { value: "2025-06-24 12:00 PM", label: "Tue, Jun 24, 12:00 PM" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery Section */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="lg:w-2/3 relative">
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden bg-gray-200">
              <Slider images={propertyImages} />
            </div>
            <div className="absolute top-4 right-4 flex gap-2 z-10">
              <button
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
                title="Copy Link"
              >
                <svg
                  className="w-5 h-5 text-[#416577]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M13.828 10.172a4 4 0 010 5.656l-3.535 3.535a4 4 0 01-5.657-5.657l1.414-1.414" />
                  <path d="M10.172 13.828a4 4 0 010-5.656l3.535-3.535a4 4 0 015.657 5.657l-1.414 1.414" />
                </svg>
              </button>
              <a
                href={`mailto:?subject=Check out this property&body=${window.location.href}`}
                className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
                title="Share by Email"
              >
                <svg
                  className="w-5 h-5 text-[#416577]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M16 12H8m8 0a4 4 0 11-8 0 4 4 0 018 0zm0 0v4m0-4V8" />
                </svg>
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
                title="Share on Facebook"
              >
                <svg className="w-5 h-5 text-[#416577]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 5 3.657 9.127 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.632.771-1.632 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17 22 12z" />
                </svg>
              </a>
              <button
                className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
                title="3D Tour (Coming Soon)"
              >
                <span className="text-xs text-[#416577] font-bold">3D</span>
              </button>
              <button
                className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
                title="Video Tour (Coming Soon)"
              >
                <svg
                  className="w-5 h-5 text-[#416577]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
                </svg>
              </button>
              <button
                className="bg-white rounded-full p-2 shadow hover:bg-gray-100 transition-colors"
                title="View Map"
                onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}
              >
                <svg
                  className="w-5 h-5 text-[#416577]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M9 20l-5.447-2.724A2 2 0 013 15.382V5.618a2 2 0 011.553-1.894L9 2m6 18l5.447-2.724A2 2 0 0021 15.382V5.618a2 2 0 00-1.553-1.894L15 2m-6 0v18m6-18v18" />
                </svg>
              </button>
            </div>
          </div>
          <div className="lg:w-1/3 flex flex-col gap-4">
            {propertyImages.slice(0, 3).map((image, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative h-[120px] lg:h-[156px] rounded-lg overflow-hidden cursor-pointer transition-all ${
                  selectedImage === index ? "ring-2 ring-[#4C924D]" : "hover:opacity-90"
                }`}
              >
                <img
                  src={image || "https://via.placeholder.com/400x300"}
                  alt={`View ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Property Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h1 className="text-2xl lg:text-3xl font-bold text-[#416577] mb-2">{post.title}</h1>
                    <div className="flex items-center text-gray-600 mb-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 text-[#4C924D]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className="text-sm lg:text-base">
                        {post.address}, {post.city}, {post.state} {post.zip}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>{post.bedrooms} beds</span>
                      <span>• {post.bathrooms} baths</span>
                      <span>• {post.size} sqft</span>
                      {post.mls && <span>• MLS#: {post.mls}</span>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="text-2xl lg:text-3xl font-bold text-[#4C924D]">${post.price?.toLocaleString()}</div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={() => setIsTourModalOpen(true)}
                        className="flex items-center justify-center px-4 py-2 bg-[#4C924D] text-white rounded-md hover:bg-[#3d7a3e] transition-colors"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {post.type === "rent" ? "Request a Tour" : "Schedule Tour"}
                      </button>
                      {post.type === "buy" && (
                        <button
                          onClick={() => setIsContactModalOpen(true)}
                          className="flex items-center justify-center px-4 py-2 border border-[#4C924D] text-[#4C924D] rounded-md hover:bg-[#4C924D]/10 transition-colors"
                        >
                          Contact Agent
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Price History */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Price History & Estimate</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-[#c99133] mb-1">${post.price?.toLocaleString()}</div>
                    <div className="text-gray-500 text-sm mb-2">AksumBase Estimate</div>
                    <div className="text-xs text-gray-400">Confidence: High</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-700 mb-2">Price History</div>
                    <ul className="text-sm text-gray-500 space-y-1">
                      <li>
                        Listed for ${post.price?.toLocaleString()} on {new Date(post.createdAt).toLocaleDateString()}
                      </li>
                      <li>Previous sale: $850,000 (2021)</li>
                      <li>Price change: -$23,000 (2022)</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-700 mb-2">Nearby Comps</div>
                    <ul className="text-sm text-gray-500 space-y-1">
                      <li>123 Oak St: $1,020,000</li>
                      <li>456 Pine Ave: $1,080,000</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Monthly Cost Breakdown */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Monthly Cost Breakdown</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Principal & Interest</label>
                    <div className="font-semibold">$2,500</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Property Taxes</label>
                    <div className="font-semibold">$350</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Home Insurance</label>
                    <div className="font-semibold">$120</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">HOA Fees</label>
                    <div className="font-semibold">${post.hoaFees || 0}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">PMI</label>
                    <div className="font-semibold">$0</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Total Est. Payment</label>
                    <div className="font-bold text-[#4C924D]">$2,970</div>
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-3">Adjustable calculator coming soon.</div>
              </div>

              {/* Description */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Description</h2>
                <div
                  className="prose max-w-none text-gray-700"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(post.description || "No description available"),
                  }}
                />
              </div>

              {/* Location & Neighborhood */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Location & Neighborhood</h2>
                <div id="map" className="h-64 lg:h-80 rounded-lg overflow-hidden mb-4 bg-gray-200">
                  <Map items={[post]} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="font-semibold text-gray-700 mb-1">Nearby Listings</div>
                    <div className="text-xs text-gray-400">Coming soon</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="font-semibold text-gray-700 mb-1">Commute Times</div>
                    <div className="text-xs text-gray-400">Coming soon</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="font-semibold text-gray-700 mb-1">Crime Data</div>
                    <div className="text-xs text-gray-400">Coming soon</div>
                  </div>
                </div>
              </div>

              {/* Schools */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Schools</h2>
                <div className="text-sm text-gray-700">{post.post?.school || "School information coming soon."}</div>
              </div>

              {/* Comparable Homes */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Comparable Homes</h2>
                <div className="text-xs text-gray-400">Auto-generated comps coming soon.</div>
              </div>

              {/* Market Trends */}
              <div className="p-6">
                <h2 className="text-xl font-semibold text-[#416577] mb-4">Market Trends</h2>
                <div className="text-xs text-gray-400">Area market trends coming soon.</div>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-6 space-y-6">
              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleSave}
                  disabled={bookmarkLoading}
                  className={`w-full flex items-center justify-center py-3 px-4 border border-[#E1C521] rounded-md shadow-sm text-sm font-medium transition-colors ${
                    isSaved ? "bg-[#E1C521] text-white" : "bg-white text-[#E1C521]"
                  } hover:bg-[#E1C521]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E1C521] disabled:opacity-50`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill={isSaved ? "currentColor" : "none"}
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                  {bookmarkLoading ? "Loading..." : isSaved ? "Saved" : "Save Property"}
                </button>
                <button
                  className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                  onClick={() => window.print()}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-6 0v4m0 0h4m-4 0H8"
                    />
                  </svg>
                  Print Listing
                </button>
              </div>

              {/* Contact Agent - Only for buy type */}
              {post.type === "buy" && (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-[#416577] mb-4">Contact Agent</h2>
                    <div className="flex items-center mb-4">
                      <img
                        src={post.userAvatar || "https://via.placeholder.com/40"}
                        alt={post.userName}
                        className="h-10 w-10 rounded-full object-cover border-2 border-[#4C924D]"
                      />
                      <div className="ml-3">
                        <div className="font-medium text-gray-700">{post.userName}</div>
                        <div className="text-xs text-gray-500">AksumBase Agent</div>
                      </div>
                    </div>
                    <form onSubmit={handleContactSubmit} className="space-y-3">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4C924D] focus:border-transparent"
                        required
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4C924D] focus:border-transparent"
                        required
                      />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Your Phone"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4C924D] focus:border-transparent"
                      />
                      <textarea
                        name="message"
                        placeholder="Message"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4C924D] focus:border-transparent"
                        rows={3}
                        required
                        defaultValue={`I'm interested in ${post.title} at ${post.address}`}
                      />
                      <button
                        type="submit"
                        className="w-full bg-[#4C924D] text-white py-2 rounded-md font-semibold hover:bg-[#3d7a3e] transition-colors"
                      >
                        Request Info
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* Tour Request Info - Only for rent type */}
              {post.type === "rent" && (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-[#416577] mb-4">Schedule a Tour</h2>
                    <div className="flex items-center mb-4">
                      <img
                        src={post.userAvatar || "https://via.placeholder.com/40"}
                        alt={post.userName}
                        className="h-10 w-10 rounded-full object-cover border-2 border-[#4C924D]"
                      />
                      <div className="ml-3">
                        <div className="font-medium text-gray-700">{post.userName}</div>
                        <div className="text-xs text-gray-500">Property Manager</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsTourModalOpen(true)}
                      className="w-full bg-[#4C924D] text-white py-2 rounded-md font-semibold hover:bg-[#3d7a3e] transition-colors"
                    >
                      Request a Tour
                    </button>
                    <p className="text-xs text-gray-500 mt-2 text-center">Schedule a viewing at your convenience</p>
                  </div>
                </div>
              )}

              {/* Property Details */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-[#416577] mb-4">Property Details</h2>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">Utilities</p>
                        <p className="text-sm text-gray-500">{post.utilities || "Not specified"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">Pet Policy</p>
                        <p className="text-sm text-gray-500">{post.pet || "Not specified"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">Income Policy</p>
                        <p className="text-sm text-gray-500">{post.income || "Not specified"}</p>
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
                    <div className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M12 14l9-5-9-5-9 5 9 5z" />
                          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">School</p>
                        <p className="text-sm text-gray-500">{post.post?.school || "Information not available"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M8 7H6a2 2 0 00-2 2v.93a2 2 0 00.93 1.93l1.07.8"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">Bus Stop</p>
                        <p className="text-sm text-gray-500">{post.post?.bus || "Information not available"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-[#4C924D]/10 text-[#4C924D]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">Restaurant</p>
                        <p className="text-sm text-gray-500">{post.post?.restaurant || "Information not available"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tour Modal */}
      <Modal
        title={tourStep === 1 ? "Request a tour" : "Confirm your tour"}
        open={isTourModalOpen}
        onCancel={() => {
          setIsTourModalOpen(false)
          setTourStep(1)
        }}
        footer={null}
        width={500}
        className="rounded-xl"
        style={{ maxHeight: "90vh" }}
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto", padding: "20px" }}
      >
        <div className="space-y-4">
          {/* Property Info */}
          <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
            <img
              src={propertyImages[0] || "https://via.placeholder.com/80x60"}
              alt="Property"
              className="w-20 h-16 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">
                {post.address}, {post.city}, {post.state} {post.zip}
              </div>
              <div className="text-xs text-gray-500">
                {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
              </div>
            </div>
          </div>

          {tourStep === 1 ? (
            <div>
              <p className="text-sm text-gray-600 mb-4">Select your preferred tour time:</p>
              <div className="space-y-2">
                {tourOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id={option.value}
                      name="tourTime"
                      checked={tourForm.selectedTimes.includes(option.value)}
                      onChange={() => handleTimeSelection(option.value)}
                      className="w-4 h-4 text-[#4C924D] border-gray-300 focus:ring-[#4C924D]"
                    />
                    <label htmlFor={option.value} className="text-sm cursor-pointer">
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  type="primary"
                  onClick={handleTourSubmit}
                  className="flex-1"
                  disabled={tourForm.selectedTimes.length === 0}
                >
                  Next
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-600 mb-4">How can we reach out to confirm the tour?</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <Input
                    value={tourForm.name}
                    onChange={(e) => setTourForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <Input
                    value={tourForm.phone}
                    onChange={(e) => setTourForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <TextArea
                    value={tourForm.message}
                    onChange={(e) => setTourForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Additional message"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={() => setTourStep(1)} className="flex-1">
                  Back
                </Button>
                <Button type="primary" onClick={handleTourSubmit} className="flex-1">
                  Request Tour
                </Button>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Contact Modal */}
      <Modal
        title="Contact agent"
        open={isContactModalOpen}
        onCancel={() => setIsContactModalOpen(false)}
        footer={null}
        width={500}
        className="rounded-xl"
        style={{ maxHeight: "90vh" }}
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto", padding: "20px" }}
      >
        <div className="space-y-4">
          {/* Property Info */}
          <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
            <img
              src={propertyImages[0] || "https://via.placeholder.com/80x60"}
              alt="Property"
              className="w-20 h-16 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">
                {post.address}, {post.city}, {post.state} {post.zip}
              </div>
              <div className="text-xs text-gray-500">
                {post.bedrooms} bd | {post.bathrooms} ba | {post.size} sqft
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <Input
                value={contactForm.name}
                onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
              <Input
                value={contactForm.phone}
                onChange={(e) => setContactForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Your phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <TextArea
                value={contactForm.message}
                onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Your message"
                rows={4}
              />
            </div>
          </div>
          <div className="pt-4">
            <Button type="primary" onClick={handleModalContactSubmit} className="w-full">
              Contact Agent
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default SinglePageDetails
