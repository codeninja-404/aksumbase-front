// // import { useState, useContext, useRef } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import ReactQuill from 'react-quill';
// // import 'react-quill/dist/quill.snow.css';
// // import { toast } from 'react-hot-toast';
// // import { AuthContext } from '../../context/AuthContext';
// // import UploadWidget from '../../components/uploadWidget/UploadWidget';
// // import { apiRequest } from '../../lib/apiRequest';
// // import Swal from 'sweetalert2';
// // const NewPropertyListing = () => {
// //     const [value, setValue] = useState(''); // This is from ReactQuill
// //     const [images, setImages] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     const [error, setError] = useState(null);
// //     const { currentUser } = useContext(AuthContext);
// //     const navigate = useNavigate();
// //     const quillRef = useRef(null);
// //     const [formData, setFormData] = useState({
// //         title: '',
// //         price: '',
// //         address: '',
// //         city: '',
// //         state: '',
// //         zip: '',
// //         latitude: '',
// //         longitude: '',
// //         neighborhood: '',
// //         type: 'buy',
// //         property: 'single',
// //         bedrooms: 1,
// //         bathrooms: 1,
// //         size: 0,
// //         lotSize: '',
// //         yearBuilt: '',
// //         hoaFees: '',
// //         listingStatus: '',
// //         listingType: '',
// //         leaseLength: '',
// //         furnished: false,
// //         deposit: '',
// //         moveInDate: '',
// //         amenities: [],
// //         garage: false,
// //         basement: false,
// //         fireplace: false,
// //         pool: false,
// //         pet: '',
// //         utilities: '',
// //         income: '',
// //         school: '',
// //         bus: '',
// //         restaurant: '',
// //         images: [],
// //         description: '',
// //     });

// //     const handleInputChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData({
// //             ...formData,
// //             [name]: name === 'price' || name === 'bedrooms' || name === 'bathrooms' || name === 'size'
// //                 ? Number(value)
// //                 : value,
// //         });
// //     };

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setError(null);
// //         if (!currentUser) {
// //             toast.error('Please login to create a property');
// //             return;
// //         }

// //         // Validate required fields
// //         if (!formData.title || !formData.price || !formData.address || !formData.city) {
// //             toast.error('Please fill in all required fields');
// //             return;
// //         }

// //         try {
// //             setLoading(true);
// //             Swal.fire({
// //                 title: 'Are you sure?',
// //                 text: 'Are you sure you want to create this property listing?',
// //                 icon: 'warning',
// //                 showCancelButton: true,
// //                 confirmButtonColor: '#3085d6',
// //             }).then(async (result) => {
// //                 if (result.isConfirmed) {
// //                     await apiRequest.post('/posts', {
// //                         ...formData,
// //                         images,
// //                         description: value,
// //                         latitude: formData.latitude,
// //                         longitude: formData.longitude,
// //                     });

// //                     navigate('/');
// //                 }
// //             });
// //         } catch (error) {
// //             console.error('Error creating post:', error);
// //             Swal.fire({
// //                 title: 'Error',
// //                 text: 'Failed to create property listing',
// //                 icon: 'error',
// //             });
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     // Quill modules configuration
// //     const modules = {
// //         toolbar: [
// //             [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
// //             ['bold', 'italic', 'underline', 'strike'],
// //             [{ 'list': 'ordered' }, { 'list': 'bullet' }],
// //             [{ 'color': [] }, { 'background': [] }],
// //             [{ 'color': [] }, { 'background': [] }],
// //             [{ 'color': [] }, { 'background': [] }],
// //         ]
// //     };

// //     const formats = [
// //         'header',
// //         'bold', 'italic', 'underline', 'strike',
// //         'bold', 'italic', 'underline', 'strike',
// //         'color', 'background',
// //         'bold', 'italic', 'underline', 'strike',
// //         'color', 'background',

// //         'color', 'background',
// //         'list', 'bullet',
// //         'link', 'image',
// //         'clean'
// //     ];

// //     return (
// //         <div className="bg-[#2e261d]/5 min-h-screen py-8">
// //             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
// //                     <div className="p-6 bg-gradient-to-r from-[#1e498c]/10 to-[#8cb4d4]/10 border-b">
// //                         <h1 className="text-3xl font-bold text-[#1e498c]">Create New Property Listing</h1>
// //                         <p className="text-[#2e261d] mt-2">Fill in the details below to list your property</p>
// //                     </div>

// //                     <div className="md:flex">
// //                         {/* Form Section */}
// //                         <div className="md:w-2/3 p-6">
// //                             <form onSubmit={handleSubmit} className="space-y-8">
// //                                 {/* Progress indicator */}
// //                                 <div className="mb-8">
// //                                     <div className="flex items-center justify-between mb-2">
// //                                         <span className="text-sm font-medium text-[#1e498c]">Basic Info</span>
// //                                         <span className="text-sm font-medium text-[#2e261d]">Details</span>
// //                                         <span className="text-sm font-medium text-[#2e261d]">Images</span>
// //                                         <span className="text-sm font-medium text-[#2e261d]">Review</span>
// //                                     </div>
// //                                     <div className="w-full bg-[#8cb4d4]/20 rounded-full h-2">
// //                                         <div className="bg-[#1e498c] h-2 rounded-full w-1/4"></div>
// //                                     </div>
// //                                 </div>

// //                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //                                     {/* Basic Information */}
// //                                     <div className="space-y-6 col-span-2">
// //                                         <div className="flex items-center">
// //                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
// //                                                 1
// //                                             </div>
// //                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Basic Information</h2>
// //                                         </div>

// //                                         <div className="ml-11">
// //                                             <div className="mb-5">
// //                                                 <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
// //                                                 <input
// //                                                     id="title"
// //                                                     name="title"
// //                                                     type="text"
// //                                                     required
// //                                                     placeholder="Enter property title"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.title}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div className="mb-5">
// //                                                 <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price</label>
// //                                                 <div className="relative rounded-md shadow-sm">
// //                                                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                         <span className="text-gray-500 sm:text-sm">$</span>
// //                                                     </div>
// //                                                     <input
// //                                                         id="price"
// //                                                         name="price"
// //                                                         type="number"
// //                                                         required
// //                                                         min="0"
// //                                                         placeholder="0"
// //                                                         className="pl-7 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                         value={formData.price}
// //                                                         onChange={handleInputChange}
// //                                                     />
// //                                                 </div>
// //                                             </div>
// //                                         </div>
// //                                     </div>

// //                                     {/* Location */}
// //                                     <div className="space-y-6 col-span-2">
// //                                         <div className="flex items-center">
// //                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
// //                                                 2
// //                                             </div>
// //                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Location</h2>
// //                                         </div>

// //                                         <div className="ml-11 grid grid-cols-1 md:grid-cols-3 gap-5">
// //                                             <div>
// //                                                 <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
// //                                                 <input
// //                                                     id="address"
// //                                                     name="address"
// //                                                     type="text"
// //                                                     required
// //                                                     placeholder="Street address"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.address}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
// //                                                 <input
// //                                                     id="city"
// //                                                     name="city"
// //                                                     type="text"
// //                                                     required
// //                                                     placeholder="City name"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.city}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State</label>
// //                                                 <input
// //                                                     id="state"
// //                                                     name="state"
// //                                                     type="text"
// //                                                     required
// //                                                     placeholder="State name"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.state}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="zip" className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
// //                                                 <input
// //                                                     id="zip"
// //                                                     name="zip"
// //                                                     type="text"
// //                                                     required
// //                                                     placeholder="Zip Code"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.zip}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
// //                                                 <input
// //                                                     id="latitude"
// //                                                     name="latitude"
// //                                                     type="text"
// //                                                     defaultValue="0"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.latitude}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
// //                                                 <input
// //                                                     id="longitude"
// //                                                     name="longitude"
// //                                                     type="text"
// //                                                     defaultValue="0"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.longitude}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                         </div>
// //                                     </div>

// //                                     {/* Property Details */}
// //                                     <div className="space-y-6 col-span-2">
// //                                         <div className="flex items-center">
// //                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
// //                                                 3
// //                                             </div>
// //                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Property Details</h2>
// //                                         </div>

// //                                         <div className="ml-11 grid grid-cols-1 md:grid-cols-3 gap-5">
// //                                             <div>
// //                                                 <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Listing Type</label>
// //                                                 <select
// //                                                     name="type"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.type}
// //                                                     onChange={handleInputChange}
// //                                                 >
// //                                                     <option value="rent">For Rent</option>
// //                                                     <option value="buy">For Sale</option>
// //                                                 </select>
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="property" className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
// //                                                 <select
// //                                                     name="property"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.property}
// //                                                     onChange={handleInputChange}
// //                                                 >
// //                                                     <option value="apartment">Apartment</option>
// //                                                     <option value="house">House</option>
// //                                                     <option value="condo">Condo</option>
// //                                                     <option value="land">Land</option>
// //                                                     <option value="townhome">Townhome</option>
// //                                                     <option value="multiFamily">Multi-Family</option>
// //                                                     <option value="duplex">Duplex</option>
// //                                                     <option value="room">Room</option>

// //                                                 </select>
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-1">Size (sqft)</label>
// //                                                 <input
// //                                                     id="size"
// //                                                     name="size"
// //                                                     type="number"
// //                                                     min="0"
// //                                                     required
// //                                                     placeholder="0"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.size}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="bedroom" className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
// //                                                 <input
// //                                                     id="bedroom"
// //                                                     name="bedrooms"
// //                                                     type="number"
// //                                                     min="1"
// //                                                     required
// //                                                     placeholder="1"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.bedrooms}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>

// //                                             <div>
// //                                                 <label htmlFor="bathroom" className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
// //                                                 <input
// //                                                     id="bathroom"
// //                                                     name="bathrooms"
// //                                                     type="number"
// //                                                     min="1"
// //                                                     required
// //                                                     placeholder="1"
// //                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     value={formData.bathrooms}
// //                                                     onChange={handleInputChange}
// //                                                 />
// //                                             </div>
// //                                         </div>
// //                                     </div>

// //                                     {/* Additional Details */}
// //                                     <div className="col-span-2 space-y-6">
// //                                         <div className="flex items-center">
// //                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
// //                                                 4
// //                                             </div>
// //                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Additional Details</h2>
// //                                         </div>

// //                                         <div className="ml-11">
// //                                             <div className="mb-5">
// //                                                 <label className="block text-gray-700 text-sm font-bold mb-2">
// //                                                     Description
// //                                                 </label>
// //                                                 <ReactQuill
// //                                                     ref={quillRef}
// //                                                     value={value}
// //                                                     onChange={setValue}
// //                                                     theme="snow"
// //                                                     modules={modules}
// //                                                     formats={formats}
// //                                                     placeholder="Write your description here..."
// //                                                     className="h-48 mb-12"
// //                                                 />
// //                                             </div>

// //                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
// //                                                 <div>
// //                                                     <label htmlFor="utilities" className="block text-sm font-medium text-gray-700 mb-1">Utilities Policy</label>
// //                                                     <select
// //                                                         name="utilities"
// //                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     >
// //                                                         <option value="owner">Owner is responsible</option>
// //                                                         <option value="tenant">Tenant is responsible</option>
// //                                                         <option value="shared">Shared</option>
// //                                                     </select>
// //                                                 </div>

// //                                                 <div>
// //                                                     <label htmlFor="pet" className="block text-sm font-medium text-gray-700 mb-1">Pet Policy</label>
// //                                                     <select
// //                                                         name="pet"
// //                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     >
// //                                                         <option value="allowed">Allowed</option>
// //                                                         <option value="not-allowed">Not Allowed</option>
// //                                                     </select>
// //                                                 </div>

// //                                                 <div>
// //                                                     <label htmlFor="income" className="block text-sm font-medium text-gray-700 mb-1">Income Policy</label>
// //                                                     <input
// //                                                         id="income"
// //                                                         name="income"
// //                                                         type="text"
// //                                                         placeholder="e.g. 3x monthly rent required"
// //                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     />
// //                                                 </div>

// //                                                 <div>
// //                                                     <label htmlFor="school" className="block text-sm font-medium text-gray-700 mb-1">Distance to School (miles)</label>
// //                                                     <input
// //                                                         id="school"
// //                                                         name="school"
// //                                                         type="number"
// //                                                         min="0"
// //                                                         step="0.1"
// //                                                         placeholder="0.0"
// //                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     />
// //                                                 </div>

// //                                                 <div>
// //                                                     <label htmlFor="bus" className="block text-sm font-medium text-gray-700 mb-1">Distance to Bus Stop (miles)</label>
// //                                                     <input
// //                                                         id="bus"
// //                                                         name="bus"
// //                                                         type="number"
// //                                                         min="0"
// //                                                         step="0.1"
// //                                                         placeholder="0.0"
// //                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     />
// //                                                 </div>

// //                                                 <div>
// //                                                     <label htmlFor="restaurant" className="block text-sm font-medium text-gray-700 mb-1">Distance to Restaurant (miles)</label>
// //                                                     <input
// //                                                         id="restaurant"
// //                                                         name="restaurant"
// //                                                         type="number"
// //                                                         min="0"
// //                                                         step="0.1"
// //                                                         placeholder="0.0"
// //                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
// //                                                     />
// //                                                 </div>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>

// //                                 <div className="bg-[#c99133]/10 rounded-lg p-4 border border-[#c99133]/30">
// //                                     <h3 className="text-sm font-medium text-[#1e498c] mb-2">Tips for a great listing</h3>
// //                                     <ul className="text-xs text-[#2e261d] space-y-2">
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Include high-quality photos from multiple angles
// //                                         </li>
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Be detailed and honest in your description
// //                                         </li>
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Highlight unique features and nearby amenities
// //                                         </li>
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Provide accurate measurements and distances
// //                                         </li>
// //                                     </ul>
// //                                 </div>

// //                                 <div className="pt-5 border-t border-gray-200 mt-8">
// //                                     <div className="flex justify-end">
// //                                         <button
// //                                             type="button"
// //                                             onClick={() => navigate(-1)}
// //                                             className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] transition-all"
// //                                         >
// //                                             Cancel
// //                                         </button>
// //                                         <button
// //                                             type="submit"
// //                                             disabled={loading}
// //                                             className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] disabled:opacity-50 transition-all"
// //                                         >
// //                                             {loading ? 'Creating...' : 'Create Listing'}
// //                                         </button>
// //                                     </div>
// //                                 </div>

// //                                 {error && (
// //                                     <div className="rounded-md bg-red-50 p-4 mt-6">
// //                                         <div className="flex">
// //                                             <div className="flex-shrink-0">
// //                                                 <svg className="h-5 w-5 text-[#E91D24]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
// //                                                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
// //                                                 </svg>
// //                                             </div>
// //                                             <div className="ml-3">
// //                                                 <h3 className="text-sm font-medium text-red-800">{error}</h3>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 )}
// //                             </form>
// //                         </div>

// //                         {/* Image Upload Section */}
// //                         <div className="md:w-1/3 bg-gray-50 p-6 border-l">
// //                             <div className="sticky top-6">
// //                                 <div className="flex items-center mb-6">
// //                                     <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
// //                                         5
// //                                     </div>
// //                                     <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Property Images</h2>
// //                                 </div>

// //                                 <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
// //                                     <div className="flex items-center justify-between mb-4">
// //                                         <span className="text-sm font-medium text-gray-700">Images ({images.length}/10)</span>
// //                                         {images.length > 0 && (
// //                                             <button
// //                                                 type="button"
// //                                                 onClick={() => setImages([])}
// //                                                 className="text-xs text-[#E91D24] hover:text-red-800"
// //                                             >
// //                                                 Clear all
// //                                             </button>
// //                                         )}
// //                                     </div>

// //                                     <div className="grid grid-cols-2 gap-4 mb-4">
// //                                         {images.map((image, index) => (
// //                                             <div key={index} className="relative group">
// //                                                 <img
// //                                                     src={image}
// //                                                     alt={`Property ${index + 1}`}
// //                                                     className="h-32 w-full object-cover rounded-md shadow-sm"
// //                                                 />
// //                                                 <button
// //                                                     type="button"
// //                                                     onClick={() => setImages(images.filter((_, i) => i !== index))}
// //                                                     className="absolute top-2 right-2 bg-[#E91D24] text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
// //                                                 >
// //                                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //                                                     </svg>
// //                                                 </button>
// //                                             </div>
// //                                         ))}

// //                                         {images.length === 0 && (
// //                                             <div className="col-span-2 border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center text-gray-500">
// //                                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// //                                                 </svg>
// //                                                 <p className="text-sm">No images uploaded yet</p>
// //                                             </div>
// //                                         )}
// //                                     </div>

// //                                     <div className="mt-4">
// //                                         <UploadWidget
// //                                             uwConfig={{
// //                                                 multiple: true,
// //                                                 cloudName: "johuruljoy",
// //                                                 uploadPreset: "aksumbase_estate",
// //                                                 folder: "posts",
// //                                             }}
// //                                             setState={setImages}
// //                                         />

// //                                         <p className="mt-2 text-xs text-gray-500">
// //                                             Upload high-quality images of your property. You can upload multiple images (max 10).
// //                                         </p>
// //                                     </div>
// //                                 </div>

// //                                 <div className="bg-[#E1C521]/10 rounded-lg p-4 border border-[#E1C521]/30">
// //                                     <h3 className="text-sm font-medium text-[#416577] mb-2">Tips for a great listing</h3>
// //                                     <ul className="text-xs text-gray-700 space-y-2">
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Include high-quality photos from multiple angles
// //                                         </li>
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Be detailed and honest in your description
// //                                         </li>
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Highlight unique features and nearby amenities
// //                                         </li>
// //                                         <li className="flex items-start">
// //                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                                             </svg>
// //                                             Provide accurate measurements and distances
// //                                         </li>
// //                                     </ul>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default NewPropertyListing;

// import { useState, useContext, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';
// import { toast } from 'react-hot-toast';
// import { AuthContext } from '../../context/AuthContext';
// import UploadWidget from '../../components/uploadWidget/UploadWidget';
// import { apiRequest } from '../../lib/apiRequest';
// import Swal from 'sweetalert2';
// import { Form, Input, Select, Button, InputNumber } from 'antd'; // Import Ant Design components

// const { Option } = Select;

// const NewPropertyListing = () => {
//     const [value, setValue] = useState(''); // ReactQuill state
//     const [images, setImages] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const { currentUser } = useContext(AuthContext);
//     const navigate = useNavigate();
//     const quillRef = useRef(null);
//     const [form] = Form.useForm(); // Ant Design form instance

//     const handleSubmit = async (values) => {
//         setError(null);
//         if (!currentUser) {
//             toast.error('Please login to create a property');
//             return;
//         }

//         try {
//             setLoading(true);
//             Swal.fire({
//                 title: 'Are you sure?',
//                 text: 'Are you sure you want to create this property listing?',
//                 icon: 'warning',
//                 showCancelButton: true,
//                 confirmButtonColor: '#3085d6',
//             }).then(async (result) => {
//                 if (result.isConfirmed) {
//                     await apiRequest.post('/posts', {
//                         ...values,
//                         images,
//                         description: value,
//                         latitude: values.latitude || '0',
//                         longitude: values.longitude || '0',
//                         bedrooms: Number(values.bedrooms),
//                         bathrooms: Number(values.bathrooms),
//                         size: Number(values.size),
//                         price: Number(values.price),
//                     });
//                     navigate('/');
//                 }
//             });
//         } catch (error) {
//             console.error('Error creating post:', error);
//             Swal.fire({
//                 title: 'Error',
//                 text: 'Failed to create property listing',
//                 icon: 'error',
//             });
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Quill modules configuration
//     const modules = {
//         toolbar: [
//             [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
//             ['bold', 'italic', 'underline', 'strike'],
//             [{ 'list': 'ordered' }, { 'list': 'bullet' }],
//             [{ 'color': [] }, { 'background': [] }],
//         ]
//     };

//     const formats = [
//         'header',
//         'bold', 'italic', 'underline', 'strike',
//         'list', 'bullet',
//         'color', 'background',
//         'link', 'image',
//         'clean'
//     ];

//     return (
//         <div className="bg-[#2e261d]/5 min-h-screen py-8">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//                     <div className="p-6 bg-gradient-to-r from-[#1e498c]/10 to-[#8cb4d4]/10 border-b">
//                         <h1 className="text-3xl font-bold text-[#1e498c]">Create New Property Listing</h1>
//                         <p className="text-[#2e261d] mt-2">Fill in the details below to list your property</p>
//                     </div>

//                     <div className="md:flex">
//                         {/* Form Section */}
//                         <div className="md:w-2/3 p-6">
//                             <Form
//                                 form={form}
//                                 onFinish={handleSubmit}
//                                 layout="vertical"
//                                 className="space-y-8"
//                                 initialValues={{
//                                     type: 'buy',
//                                     property: 'single',
//                                     bedrooms: 1,
//                                     bathrooms: 1,
//                                     size: 0,
//                                     latitude: '0',
//                                     longitude: '0',
//                                 }}
//                             >
//                                 {/* Progress indicator */}
//                                 <div className="mb-8">
//                                     <div className="flex items-center justify-between mb-2">
//                                         <span className="text-sm font-medium text-[#1e498c]">Basic Info</span>
//                                         <span className="text-sm font-medium text-[#2e261d]">Details</span>
//                                         <span className="text-sm font-medium text-[#2e261d]">Images</span>
//                                         <span className="text-sm font-medium text-[#2e261d]">Review</span>
//                                     </div>
//                                     <div className="w-full bg-[#8cb4d4]/20 rounded-full h-2">
//                                         <div className="bg-[#1e498c] h-2 rounded-full w-1/4"></div>
//                                     </div>
//                                 </div>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                     {/* Basic Information */}
//                                     <div className="space-y-6 col-span-2">
//                                         <div className="flex items-center">
//                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
//                                                 1
//                                             </div>
//                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Basic Information</h2>
//                                         </div>

//                                         <div className="ml-11">
//                                             <Form.Item
//                                                 label="Property Title"
//                                                 name="title"
//                                                 rules={[{ required: true, message: 'Please enter the property title' }]}
//                                             >
//                                                 <Input
//                                                     placeholder="Enter property title"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Price"
//                                                 name="price"
//                                                 rules={[{ required: true, message: 'Please enter the price' }]}
//                                             >
//                                                 <InputNumber
//                                                     prefix="$"
//                                                     min={0}
//                                                     placeholder="0"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     style={{ width: '100%' }}
//                                                 />
//                                             </Form.Item>
//                                         </div>
//                                     </div>

//                                     {/* Location */}
//                                     <div className="space-y-6 col-span-2">
//                                         <div className="flex items-center">
//                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
//                                                 2
//                                             </div>
//                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Location</h2>
//                                         </div>

//                                         <div className="ml-11 grid grid-cols-1 md:grid-cols-3 gap-5">
//                                             <Form.Item
//                                                 label="Address"
//                                                 name="address"
//                                                 rules={[{ required: true, message: 'Please enter the address' }]}
//                                             >
//                                                 <Input
//                                                     placeholder="Street address"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="City"
//                                                 name="city"
//                                                 rules={[{ required: true, message: 'Please enter the city' }]}
//                                             >
//                                                 <Input
//                                                     placeholder="City name"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="State"
//                                                 name="state"
//                                                 rules={[{ required: true, message: 'Please enter the state' }]}
//                                             >
//                                                 <Input
//                                                     placeholder="State name"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Zip Code"
//                                                 name="zip"
//                                                 rules={[{ required: true, message: 'Please enter the zip code' }]}
//                                             >
//                                                 <Input
//                                                     placeholder="Zip Code"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Latitude"
//                                                 name="latitude"
//                                             >
//                                                 <Input
//                                                     placeholder="Latitude"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Longitude"
//                                                 name="longitude"
//                                             >
//                                                 <Input
//                                                     placeholder="Longitude"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 />
//                                             </Form.Item>
//                                         </div>
//                                     </div>

//                                     {/* Property Details */}
//                                     <div className="space-y-6 col-span-2">
//                                         <div className="flex items-center">
//                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
//                                                 3
//                                             </div>
//                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Property Details</h2>
//                                         </div>

//                                         <div className="ml-11 grid grid-cols-1 md:grid-cols-3 gap-5">
//                                             <Form.Item
//                                                 label="Listing Type"
//                                                 name="type"
//                                                 rules={[{ required: true, message: 'Please select a listing type' }]}
//                                             >
//                                                 <Select
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 >
//                                                     <Option value="rent">For Rent</Option>
//                                                     <Option value="buy">For Sale</Option>
//                                                 </Select>
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Property Type"
//                                                 name="property"
//                                                 rules={[{ required: true, message: 'Please select a property type' }]}
//                                             >
//                                                 <Select
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                 >
//                                                     <Option value="apartment">Apartment</Option>
//                                                     <Option value="house">House</Option>
//                                                     <Option value="condo">Condo</Option>
//                                                     <Option value="land">Land</Option>
//                                                     <Option value="townhome">Townhome</Option>
//                                                     <Option value="multiFamily">Multi-Family</Option>
//                                                     <Option value="duplex">Duplex</Option>
//                                                     <Option value="room">Room</Option>
//                                                 </Select>
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Size (sqft)"
//                                                 name="size"
//                                                 rules={[{ required: true, message: 'Please enter the size' }]}
//                                             >
//                                                 <InputNumber
//                                                     min={0}
//                                                     placeholder="0"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     style={{ width: '100%' }}
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Bedrooms"
//                                                 name="bedrooms"
//                                                 rules={[{ required: true, message: 'Please enter the number of bedrooms' }]}
//                                             >
//                                                 <InputNumber
//                                                     min={1}
//                                                     placeholder="1"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     style={{ width: '100%' }}
//                                                 />
//                                             </Form.Item>

//                                             <Form.Item
//                                                 label="Bathrooms"
//                                                 name="bathrooms"
//                                                 rules={[{ required: true, message: 'Please enter the number of bathrooms' }]}
//                                             >
//                                                 <InputNumber
//                                                     min={1}
//                                                     placeholder="1"
//                                                     className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     style={{ width: '100%' }}
//                                                 />
//                                             </Form.Item>
//                                         </div>
//                                     </div>

//                                     {/* Additional Details */}
//                                     <div className="col-span-2 space-y-6">
//                                         <div className="flex items-center">
//                                             <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
//                                                 4
//                                             </div>
//                                             <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Additional Details</h2>
//                                         </div>

//                                         <div className="ml-11">
//                                             <div className="mb-5">
//                                                 <label className="block text-gray-700 text-sm font-bold mb-2">
//                                                     Description
//                                                 </label>
//                                                 <ReactQuill
//                                                     ref={quillRef}
//                                                     value={value}
//                                                     onChange={setValue}
//                                                     theme="snow"
//                                                     modules={modules}
//                                                     formats={formats}
//                                                     placeholder="Write your description here..."
//                                                     className="h-48 mb-12"
//                                                 />
//                                             </div>

//                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
//                                                 <Form.Item
//                                                     label="Utilities Policy"
//                                                     name="utilities"
//                                                 >
//                                                     <Select
//                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     >
//                                                         <Option value="owner">Owner is responsible</Option>
//                                                         <Option value="tenant">Tenant is responsible</Option>
//                                                         <Option value="shared">Shared</Option>
//                                                     </Select>
//                                                 </Form.Item>

//                                                 <Form.Item
//                                                     label="Pet Policy"
//                                                     name="pet"
//                                                 >
//                                                     <Select
//                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     >
//                                                         <Option value="allowed">Allowed</Option>
//                                                         <Option value="not-allowed">Not Allowed</Option>
//                                                     </Select>
//                                                 </Form.Item>

//                                                 <Form.Item
//                                                     label="Income Policy"
//                                                     name="income"
//                                                 >
//                                                     <Input
//                                                         placeholder="e.g. 3x monthly rent required"
//                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                     />
//                                                 </Form.Item>

//                                                 <Form.Item
//                                                     label="Distance to School (miles)"
//                                                     name="school"
//                                                 >
//                                                     <InputNumber
//                                                         min={0}
//                                                         step={0.1}
//                                                         placeholder="0.0"
//                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                         style={{ width: '100%' }}
//                                                     />
//                                                 </Form.Item>

//                                                 <Form.Item
//                                                     label="Distance to Bus Stop (miles)"
//                                                     name="bus"
//                                                 >
//                                                     <InputNumber
//                                                         min={0}
//                                                         step={0.1}
//                                                         placeholder="0.0"
//                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                         style={{ width: '100%' }}
//                                                     />
//                                                 </Form.Item>

//                                                 <Form.Item
//                                                     label="Distance to Restaurant (miles)"
//                                                     name="restaurant"
//                                                 >
//                                                     <InputNumber
//                                                         min={0}
//                                                         step={0.1}
//                                                         placeholder="0.0"
//                                                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1e498c] focus:ring-[#1e498c] transition-all"
//                                                         style={{ width: '100%' }}
//                                                     />
//                                                 </Form.Item>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="bg-[#c99133]/10 rounded-lg p-4 border border-[#c99133]/30">
//                                     <h3 className="text-sm font-medium text-[#1e498c] mb-2">Tips for a great listing</h3>
//                                     <ul className="text-xs text-[#2e261d] space-y-2">
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Include high-quality photos from multiple angles
//                                         </li>
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Be detailed and honest in your description
//                                         </li>
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Highlight unique features and nearby amenities
//                                         </li>
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#c99133] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Provide accurate measurements and distances
//                                         </li>
//                                     </ul>
//                                 </div>

//                                 <div className="pt-5 border-t border-gray-200 mt-8">
//                                     <div className="flex justify-end">
//                                         <Button
//                                             onClick={() => navigate(-1)}
//                                             className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] transition-all"
//                                         >
//                                             Cancel
//                                         </Button>
//                                         <Button
//                                             type="primary"
//                                             htmlType="submit"
//                                             loading={loading}
//                                             className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] transition-all"
//                                         >
//                                             {loading ? 'Creating...' : 'Create Listing'}
//                                         </Button>
//                                     </div>
//                                 </div>

//                                 {error && (
//                                     <div className="rounded-md bg-red-50 p-4 mt-6">
//                                         <div className="flex">
//                                             <div className="flex-shrink-0">
//                                                 <svg className="h-5 w-5 text-[#E91D24]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
//                                                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                                                 </svg>
//                                             </div>
//                                             <div className="ml-3">
//                                                 <h3 className="text-sm font-medium text-red-800">{error}</h3>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 )}
//                             </Form>
//                         </div>

//                         {/* Image Upload Section (Unchanged) */}
//                         <div className="md:w-1/3 bg-gray-50 p-6 border-l">
//                             <div className="sticky top-6">
//                                 <div className="flex items-center mb-6">
//                                     <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#1e498c] text-white">
//                                         5
//                                     </div>
//                                     <h2 className="ml-3 text-xl font-semibold text-[#1e498c]">Property Images</h2>
//                                 </div>

//                                 <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
//                                     <div className="flex items-center justify-between mb-4">
//                                         <span className="text-sm font-medium text-gray-700">Images ({images.length}/10)</span>
//                                         {images.length > 0 && (
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setImages([])}
//                                                 className="text-xs text-[#E91D24] hover:text-red-800"
//                                             >
//                                                 Clear all
//                                             </button>
//                                         )}
//                                     </div>

//                                     <div className="grid grid-cols-2 gap-4 mb-4">
//                                         {images.map((image, index) => (
//                                             <div key={index} className="relative group">
//                                                 <img
//                                                     src={image}
//                                                     alt={`Property ${index + 1}`}
//                                                     className="h-32 w-full object-cover rounded-md shadow-sm"
//                                                 />
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => setImages(images.filter((_, i) => i !== index))}
//                                                     className="absolute top-2 right-2 bg-[#E91D24] text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                                                 >
//                                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                                                     </svg>
//                                                 </button>
//                                             </div>
//                                         ))}

//                                         {images.length === 0 && (
//                                             <div className="col-span-2 border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center text-gray-500">
//                                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                                                 </svg>
//                                                 <p className="text-sm">No images uploaded yet</p>
//                                             </div>
//                                         )}
//                                     </div>

//                                     <div className="mt-4">
//                                         <UploadWidget
//                                             uwConfig={{
//                                                 multiple: true,
//                                                 cloudName: "johuruljoy",
//                                                 uploadPreset: "aksumbase_estate",
//                                                 folder: "posts",
//                                             }}
//                                             setState={setImages}
//                                         />

//                                         <p className="mt-2 text-xs text-gray-500">
//                                             Upload high-quality images of your property. You can upload multiple images (max 10).
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="bg-[#E1C521]/10 rounded-lg p-4 border border-[#E1C521]/30">
//                                     <h3 className="text-sm font-medium text-[#416577] mb-2">Tips for a great listing</h3>
//                                     <ul className="text-xs text-gray-700 space-y-2">
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Include high-quality photos from multiple angles
//                                         </li>
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Be detailed and honest in your description
//                                         </li>
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Highlight unique features and nearby amenities
//                                         </li>
//                                         <li className="flex items-start">
//                                             <svg className="h-4 w-4 text-[#4C924D] mr-1.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             Provide accurate measurements and distances
//                                         </li>
//                                     </ul>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default NewPropertyListing;

"use client";

import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Upload,
  Card,
  Row,
  Col,
  Typography,
  Progress,
  Space,
  message,
  Modal,
  Divider,
} from "antd";
import { PlusOutlined, CheckCircleOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext";
import { apiRequest } from "../../lib/apiRequest";
import Swal from "sweetalert2";

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const NewPropertyListing = () => {
  const [form] = Form.useForm();
  const [description, setDescription] = useState("");
  const [fileList, setFileList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // Get user ID from localStorage
  const getUserId = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        return user.id;
      }
      return null;
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return null;
    }
  };

  // Convert file to base64
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
  };

  const handleUploadChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files!");
      return false;
    }
    const isLt10M = file.size / 1024 / 1024 < 10;
    if (!isLt10M) {
      message.error("Image must be smaller than 10MB!");
      return false;
    }
    return false; // Prevent automatic upload
  };

  const validateRequiredFields = (values) => {
    const userId = getUserId();

    const requiredFields = {
      title: values.title,
      type: values.type,
      property: values.property,
      price: values.price,
      bedrooms: values.bedrooms,
      bathrooms: values.bathrooms,
      size: values.size,
      description: description,
      userId: userId,
    };

    const missingFields = [];

    Object.keys(requiredFields).forEach((field) => {
      const value = requiredFields[field];
      if (!value || value === "" || value === null || value === undefined) {
        missingFields.push(field);
      }
    });

    return { isValid: missingFields.length === 0, missingFields, userId };
  };

  const handleSubmit = async (values) => {
    if (!currentUser) {
      toast.error("Please login to create a property");
      return;
    }

    // Validate required fields
    const validation = validateRequiredFields(values);

    if (!validation.isValid) {
      const fieldNames = validation.missingFields
        .map((field) => {
          switch (field) {
            case "userId":
              return "User authentication";
            case "bedrooms":
              return "Bedrooms";
            case "bathrooms":
              return "Bathrooms";
            default:
              return field.charAt(0).toUpperCase() + field.slice(1);
          }
        })
        .join(", ");

      message.error(`Please fill in all required fields: ${fieldNames}`);
      return;
    }

    if (fileList.length === 0) {
      message.error("Please upload at least one image");
      return;
    }

    try {
      setLoading(true);

      const result = await Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to create this property listing?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#1e498c",
      });

      if (result.isConfirmed) {
        // Create FormData
        const formData = new FormData();

        // Add form fields
        Object.keys(values).forEach((key) => {
          if (values[key] !== undefined && values[key] !== null) {
            formData.append(key, values[key]);
          }
        });

        // Add required fields
        formData.append("description", description);
        formData.append("userId", validation.userId);

        // Add images as binary data
        fileList.forEach((file, index) => {
          if (file.originFileObj) {
            formData.append("images", file.originFileObj);
          }
        });

        await apiRequest.post("/property", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        message.success("Property listing created successfully!");
        navigate("/");
      }
    } catch (error) {
      console.error("Error creating post:", error);
      Swal.fire({
        title: "Error",
        text: "Failed to create property listing",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  // Quill modules configuration
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ color: [] }, { background: [] }],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "bullet",
    "link",
    "image",
  ];

  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        padding: "24px 0",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
        <Card style={{ borderRadius: "12px", overflow: "hidden" }}>
          <div
            style={{
              background:
                "linear-gradient(90deg, rgba(30, 73, 140, 0.1) 0%, rgba(140, 180, 212, 0.1) 100%)",
              padding: "24px",
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <Title level={2} style={{ color: "#1e498c", margin: 0 }}>
              Create New Property Listing
            </Title>
            <Text style={{ color: "#2e261d" }}>
              Fill in the details below to list your property
            </Text>
          </div>

          <Row gutter={0}>
            {/* Form Section */}
            <Col xs={24} lg={16}>
              <div style={{ padding: "24px" }}>
                {/* Progress indicator */}
                <div style={{ marginBottom: "32px" }}>
                  <Row justify="space-between" style={{ marginBottom: "8px" }}>
                    <Text strong style={{ color: "#1e498c", fontSize: "12px" }}>
                      Basic Info
                    </Text>
                    <Text style={{ color: "#2e261d", fontSize: "12px" }}>
                      Details
                    </Text>
                    <Text style={{ color: "#2e261d", fontSize: "12px" }}>
                      Images
                    </Text>
                    <Text style={{ color: "#2e261d", fontSize: "12px" }}>
                      Review
                    </Text>
                  </Row>
                  <Progress
                    percent={25}
                    showInfo={false}
                    strokeColor="#1e498c"
                    trailColor="rgba(140, 180, 212, 0.2)"
                  />
                </div>

                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSubmit}
                  initialValues={{
                    type: "buy",
                    property: "house", // Changed from "single" to "house"
                    bedrooms: 1,
                    bathrooms: 1,
                    size: 0,
                    latitude: "0",
                    longitude: "0",
                    utilities: "owner",
                    pet: "allowed",
                  }}
                >
                  {/* Basic Information */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        1
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Basic Information
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Row gutter={16}>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label={
                              <span>
                                Property Title{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="title"
                            rules={[
                              {
                                required: true,
                                message: "Please enter property title",
                              },
                            ]}
                          >
                            <Input
                              placeholder="Enter property title"
                              size="large"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label={
                              <span>
                                Price <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="price"
                            rules={[
                              { required: true, message: "Please enter price" },
                            ]}
                          >
                            <InputNumber
                              placeholder="0"
                              prefix="$"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              formatter={(value) =>
                                `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                              }
                              parser={(value) =>
                                value.replace(/\$\s?|(,*)/g, "")
                              }
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Location */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        2
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Location
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Row gutter={16}>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label="Address"
                            name="address"
                            rules={[
                              {
                                required: true,
                                message: "Please enter address",
                              },
                            ]}
                          >
                            <Input placeholder="Street address" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label="City"
                            name="city"
                            rules={[
                              { required: true, message: "Please enter city" },
                            ]}
                          >
                            <Input placeholder="City name" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label="State"
                            name="state"
                            rules={[
                              { required: true, message: "Please enter state" },
                            ]}
                          >
                            <Input placeholder="State name" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label="Zip Code"
                            name="zip"
                            rules={[
                              {
                                required: true,
                                message: "Please enter zip code",
                              },
                            ]}
                          >
                            <Input placeholder="Zip Code" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item label="Latitude" name="latitude">
                            <Input placeholder="0" size="large" />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item label="Longitude" name="longitude">
                            <Input placeholder="0" size="large" />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Property Details */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        3
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Property Details
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Row gutter={16}>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Listing Type{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="type"
                            rules={[
                              {
                                required: true,
                                message: "Please select listing type",
                              },
                            ]}
                          >
                            <Select size="large">
                              <Option value="rent">For Rent</Option>
                              <Option value="buy">For Sale</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Property Type{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="property"
                            rules={[
                              {
                                required: true,
                                message: "Please select property type",
                              },
                            ]}
                          >
                            <Select size="large">
                              <Option value="apartment">Apartment</Option>
                              <Option value="house">House</Option>
                              <Option value="condo">Condo</Option>
                              <Option value="land">Land</Option>
                              <Option value="townhome">Townhome</Option>
                              <Option value="multiFamily">Multi-Family</Option>
                              <Option value="duplex">Duplex</Option>
                              <Option value="room">Room</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Size (sqft){" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="size"
                            rules={[
                              { required: true, message: "Please enter size" },
                            ]}
                          >
                            <InputNumber
                              placeholder="0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Bedrooms <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="bedrooms"
                            rules={[
                              {
                                required: true,
                                message: "Please enter bedrooms",
                              },
                            ]}
                          >
                            <InputNumber
                              placeholder="1"
                              style={{ width: "100%" }}
                              size="large"
                              min={1}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item
                            label={
                              <span>
                                Bathrooms{" "}
                                <span style={{ color: "red" }}>*</span>
                              </span>
                            }
                            name="bathrooms"
                            rules={[
                              {
                                required: true,
                                message: "Please enter bathrooms",
                              },
                            ]}
                          >
                            <InputNumber
                              placeholder="1"
                              style={{ width: "100%" }}
                              size="large"
                              min={1}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div style={{ marginBottom: "32px" }}>
                    <Space align="center" style={{ marginBottom: "24px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#1e498c",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        4
                      </div>
                      <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                        Additional Details
                      </Title>
                    </Space>

                    <div style={{ marginLeft: "44px" }}>
                      <Form.Item
                        label={
                          <span>
                            Description <span style={{ color: "red" }}>*</span>
                          </span>
                        }
                      >
                        <ReactQuill
                          value={description}
                          onChange={setDescription}
                          theme="snow"
                          modules={modules}
                          formats={formats}
                          placeholder="Write your description here..."
                          style={{ height: "200px", marginBottom: "50px" }}
                        />
                      </Form.Item>

                      <Row gutter={16} style={{ marginTop: "50px" }}>
                        <Col xs={24} md={12}>
                          <Form.Item label="Utilities Policy" name="utilities">
                            <Select size="large">
                              <Option value="owner">
                                Owner is responsible
                              </Option>
                              <Option value="tenant">
                                Tenant is responsible
                              </Option>
                              <Option value="shared">Shared</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item label="Pet Policy" name="pet">
                            <Select size="large">
                              <Option value="allowed">Allowed</Option>
                              <Option value="not-allowed">Not Allowed</Option>
                            </Select>
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item label="Income Policy" name="income">
                            <Input
                              placeholder="e.g. 3x monthly rent required"
                              size="large"
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label="Distance to School (miles)"
                            name="school"
                          >
                            <InputNumber
                              placeholder="0.0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              step={0.1}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label="Distance to Bus Stop (miles)"
                            name="bus"
                          >
                            <InputNumber
                              placeholder="0.0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              step={0.1}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item
                            label="Distance to Restaurant (miles)"
                            name="restaurant"
                          >
                            <InputNumber
                              placeholder="0.0"
                              style={{ width: "100%" }}
                              size="large"
                              min={0}
                              step={0.1}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* Tips Section */}
                  <Card
                    style={{
                      backgroundColor: "rgba(201, 145, 51, 0.1)",
                      border: "1px solid rgba(201, 145, 51, 0.3)",
                      marginBottom: "32px",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ color: "#1e498c", marginBottom: "12px" }}
                    >
                      Tips for a great listing
                    </Title>
                    <Space direction="vertical" size="small">
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Include high-quality photos from multiple angles
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Be detailed and honest in your description
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Highlight unique features and nearby amenities
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#c99133", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#2e261d" }}>
                          Provide accurate measurements and distances
                        </Text>
                      </Space>
                    </Space>
                  </Card>

                  {/* Form Actions */}
                  <Divider />
                  <Row justify="end" gutter={16}>
                    <Col>
                      <Button size="large" onClick={() => navigate(-1)}>
                        Cancel
                      </Button>
                    </Col>
                    <Col>
                      <Button
                        type="primary"
                        size="large"
                        htmlType="submit"
                        loading={loading}
                        style={{
                          backgroundColor: "#1e498c",
                          borderColor: "#1e498c",
                        }}
                      >
                        {loading ? "Creating..." : "Create Listing"}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </div>
            </Col>

            {/* Image Upload Section */}
            <Col xs={24} lg={8}>
              <div
                style={{
                  backgroundColor: "#fafafa",
                  padding: "24px",
                  borderLeft: "1px solid #f0f0f0",
                  minHeight: "100%",
                }}
              >
                <div style={{ position: "sticky", top: "24px" }}>
                  <Space align="center" style={{ marginBottom: "24px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "#1e498c",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                      }}
                    >
                      5
                    </div>
                    <Title level={4} style={{ color: "#1e498c", margin: 0 }}>
                      Property Images
                    </Title>
                  </Space>

                  <Card style={{ marginBottom: "24px" }}>
                    <Row
                      justify="space-between"
                      align="middle"
                      style={{ marginBottom: "16px" }}
                    >
                      <Text strong>
                        Images ({fileList.length}/10){" "}
                        <span style={{ color: "red" }}>*</span>
                      </Text>
                      {fileList.length > 0 && (
                        <Button
                          type="link"
                          size="small"
                          danger
                          onClick={() => setFileList([])}
                        >
                          Clear all
                        </Button>
                      )}
                    </Row>

                    <Upload
                      listType="picture-card"
                      fileList={fileList}
                      onPreview={handlePreview}
                      onChange={handleUploadChange}
                      beforeUpload={beforeUpload}
                      multiple
                      accept="image/*"
                    >
                      {fileList.length >= 10 ? null : uploadButton}
                    </Upload>

                    <Text
                      style={{
                        fontSize: "12px",
                        color: "#666",
                        marginTop: "8px",
                        display: "block",
                      }}
                    >
                      Upload high-quality images of your property. You can
                      upload multiple images (max 10).
                    </Text>
                  </Card>

                  <Card
                    style={{
                      backgroundColor: "rgba(225, 197, 33, 0.1)",
                      border: "1px solid rgba(225, 197, 33, 0.3)",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ color: "#416577", marginBottom: "12px" }}
                    >
                      Image Upload Tips
                    </Title>
                    <Space direction="vertical" size="small">
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Include high-quality photos from multiple angles
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Show both interior and exterior views
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Highlight unique features and amenities
                        </Text>
                      </Space>
                      <Space align="start">
                        <CheckCircleOutlined
                          style={{ color: "#4C924D", marginTop: "2px" }}
                        />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Ensure good lighting and clear images
                        </Text>
                      </Space>
                    </Space>
                  </Card>
                </div>
              </div>
            </Col>
          </Row>
        </Card>
      </div>

      {/* Image Preview Modal */}
      <Modal
        open={previewOpen}
        title="Image Preview"
        footer={null}
        onCancel={() => setPreviewOpen(false)}
      >
        <img
          alt="preview"
          style={{ width: "100%" }}
          src={previewImage || "/placeholder.svg"}
        />
      </Modal>
    </div>
  );
};

export default NewPropertyListing;
