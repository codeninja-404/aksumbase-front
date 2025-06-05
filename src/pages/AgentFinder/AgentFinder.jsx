import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HomeIcon,
  UserGroupIcon,
  ChartBarIcon,
  DocumentTextIcon,
  BuildingLibraryIcon,
  TruckIcon,
  ShieldCheckIcon,
  BellIcon,
  ArrowPathIcon,
  StarIcon,
  BuildingStorefrontIcon,
  BuildingOffice2Icon,
  HomeModernIcon,
  MapPinIcon,
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  CameraIcon,
  ChatBubbleLeftIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  PresentationChartLineIcon,
  CreditCardIcon,
  BanknotesIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline';

const AgentFinder = () => {
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [serviceType, setServiceType] = useState('all');
  const [selectedTab, setSelectedTab] = useState('search'); // 'search', 'matching', 'professionals'
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [filters, setFilters] = useState({
    languages: [],
    experience: 'any',
    sales: 'any',
    services: [],
    rating: 'any',
    brokerage: '',
  });

  // Mock data for agents
  const agents = [
    {
      id: 1,
      name: 'Sarah Johnson',
      image: 'https://via.placeholder.com/150',
      rating: 4.9,
      reviews: 127,
      sales: 45,
      specialties: ['Residential', 'Luxury Homes'],
      languages: ['English', 'Spanish'],
      brokerage: 'AksumBase Premier Realty',
      experience: '15 years',
      responseRate: '98%',
      responseTime: '2 hours',
      priceRange: '$300,000 - $2,000,000',
      neighborhoods: ['Downtown', 'Westside', 'Uptown'],
      isPremier: true,
      isVerified: true,
      isTopAgent: true,
      city: 'New York',
      recentActivity: 'Sold 12 homes in the last 6 months',
      contactInfo: {
        phone: '+1 234 567 890',
        email: 'sarah@example.com',
      },
    },
    // Add more agents...
  ];

  // Mock data for other professionals
  const professionals = [
    {
      id: 1,
      name: 'John Smith',
      role: 'Loan Officer',
      image: 'https://via.placeholder.com/150',
      rating: 4.8,
      reviews: 89,
      company: 'AksumBase Mortgage',
      specialties: ['First-time Buyers', 'Refinancing'],
    },
    {
      id: 2,
      name: 'Emily Brown',
      role: 'Property Manager',
      image: 'https://via.placeholder.com/150',
      rating: 4.7,
      reviews: 76,
      company: 'AksumBase Property Management',
      specialties: ['Residential', 'Commercial'],
    },
    // Add more professionals...
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Find the perfect real estate agent
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Connect with top-rated local agents who can help you buy or sell your home
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-8 flex justify-center space-x-4">
            <button
              onClick={() => setSelectedTab('search')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'search'
                  ? 'bg-[#3d7a3e] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Search Agents
            </button>
            <button
              onClick={() => setSelectedTab('matching')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'matching'
                  ? 'bg-[#3d7a3e] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Find My Match
            </button>
            <button
              onClick={() => setSelectedTab('professionals')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'professionals'
                  ? 'bg-[#3d7a3e] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Other Professionals
            </button>
          </div>

          {/* Search Form */}
          {selectedTab === 'search' && (
            <div className="mt-12 max-w-xl mx-auto">
              <div className="grid gap-4">
                <div>
                  <label htmlFor="location" className="sr-only">
                    Enter your location
                  </label>
                  <input
                    type="text"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter city, ZIP code, or neighborhood"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-lg py-3"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  >
                    <option value="all">All Property Types</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="luxury">Luxury</option>
                  </select>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  >
                    <option value="all">All Services</option>
                    <option value="buying">Buying</option>
                    <option value="selling">Selling</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className="text-[#4C924D] hover:text-[#3d7a3e] text-sm font-medium"
                >
                  {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
                </button>
                {showAdvancedFilters && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Languages
                      </label>
                      <select
                        multiple
                        value={filters.languages}
                        onChange={(e) => setFilters({ ...filters, languages: Array.from(e.target.selectedOptions, option => option.value) })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      >
                        <option value="english">English</option>
                        <option value="spanish">Spanish</option>
                        <option value="mandarin">Mandarin</option>
                        <option value="french">French</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Experience
                      </label>
                      <select
                        value={filters.experience}
                        onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      >
                        <option value="any">Any</option>
                        <option value="5+">5+ years</option>
                        <option value="10+">10+ years</option>
                        <option value="15+">15+ years</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Sales
                      </label>
                      <select
                        value={filters.sales}
                        onChange={(e) => setFilters({ ...filters, sales: e.target.value })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      >
                        <option value="any">Any</option>
                        <option value="10+">10+ sales</option>
                        <option value="25+">25+ sales</option>
                        <option value="50+">50+ sales</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Rating
                      </label>
                      <select
                        value={filters.rating}
                        onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      >
                        <option value="any">Any</option>
                        <option value="4+">4+ stars</option>
                        <option value="4.5+">4.5+ stars</option>
                        <option value="4.8+">4.8+ stars</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Agent Matching Quiz */}
          {selectedTab === 'matching' && (
            <div className="mt-12 max-w-xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900">Find Your Perfect Agent Match</h2>
                <div className="mt-6 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Are you buying or selling?
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-4">
                      <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                        Buying
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                        Selling
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your ZIP code"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Timeline
                    </label>
                    <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                      <option>Immediately</option>
                      <option>Within 1 month</option>
                      <option>Within 3 months</option>
                      <option>Within 6 months</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Price Range
                    </label>
                    <div className="mt-1 grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Min"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Max"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <button className="w-full bg-[#3d7a3e] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                    Find My Match
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Agent Results */}
      {selectedTab === 'search' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((agent) => (
              <div key={agent.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                      <p className="text-sm text-gray-500">{agent.brokerage}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(agent.rating)
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="ml-2 text-sm text-gray-600">
                        {agent.rating} ({agent.reviews} reviews)
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      {agent.recentActivity}
                    </p>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900">Specialties:</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {agent.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900">Languages:</h4>
                    <p className="mt-1 text-sm text-gray-600">
                      {agent.languages.join(', ')}
                    </p>
                  </div>
                  <div className="mt-6">
                    <button className="w-full bg-[#3d7a3e] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                      Contact Agent
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Other Professionals */}
      {selectedTab === 'professionals' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {professionals.map((professional) => (
              <div key={professional.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center">
                    <img
                      src={professional.image}
                      alt={professional.name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900">{professional.name}</h3>
                      <p className="text-sm text-gray-500">{professional.role}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(professional.rating)
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="ml-2 text-sm text-gray-600">
                        {professional.rating} ({professional.reviews} reviews)
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900">Company:</h4>
                    <p className="mt-1 text-sm text-gray-600">{professional.company}</p>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900">Specialties:</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {professional.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6">
                    <button className="w-full bg-[#3d7a3e] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                      Contact Professional
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Why Choose Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Why choose an AksumBase agent?
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-[#3d7a3e] text-white">
                <CheckCircleIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Verified Reviews</h3>
              <p className="mt-2 text-gray-600">
                All reviews are from verified transactions
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-[#3d7a3e] text-white">
                <BellIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Fast Response</h3>
              <p className="mt-2 text-gray-600">
                Agents typically respond within 24 hours
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-[#3d7a3e] text-white">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Trusted Network</h3>
              <p className="mt-2 text-gray-600">
                All agents are licensed and vetted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentFinder; 