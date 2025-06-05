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
  CalculatorIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  PresentationChartLineIcon,
  CreditCardIcon,
  BanknotesIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline';

const HomeLoans = () => {
  const [selectedTab, setSelectedTab] = useState('calculator'); // 'calculator', 'rates', 'lenders', 'education'
  const [loanAmount, setLoanAmount] = useState('300000');
  const [downPayment, setDownPayment] = useState('60000');
  const [interestRate, setInterestRate] = useState('3.5');
  const [loanTerm, setLoanTerm] = useState('30');
  const [creditScore, setCreditScore] = useState('700');
  const [zipCode, setZipCode] = useState('');
  const [loanType, setLoanType] = useState('conventional');
  const [homePurpose, setHomePurpose] = useState('buy');

  const calculateMonthlyPayment = () => {
    const principal = parseFloat(loanAmount) - parseFloat(downPayment);
    const monthlyRate = parseFloat(interestRate) / 100 / 12;
    const numberOfPayments = parseFloat(loanTerm) * 12;

    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    return isNaN(monthlyPayment) ? '0' : monthlyPayment.toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Find the right home loan
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Compare rates, calculate payments, and get pre-qualified
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-8 flex justify-center space-x-4">
            <button
              onClick={() => setSelectedTab('calculator')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'calculator'
                  ? 'bg-[#4C924D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Mortgage Calculator
            </button>
            <button
              onClick={() => setSelectedTab('rates')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'rates'
                  ? 'bg-[#4C924D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Compare Rates
            </button>
            <button
              onClick={() => setSelectedTab('lenders')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'lenders'
                  ? 'bg-[#4C924D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Find a Lender
            </button>
            <button
              onClick={() => setSelectedTab('education')}
              className={`px-4 py-2 rounded-md ${
                selectedTab === 'education'
                  ? 'bg-[#4C924D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Loan Education
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mortgage Calculator */}
        {selectedTab === 'calculator' && (
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Mortgage Calculator</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Home Price
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                      type="text"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(e.target.value)}
                      className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Down Payment
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                      type="text"
                      value={downPayment}
                      onChange={(e) => setDownPayment(e.target.value)}
                      className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Interest Rate
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                      type="text"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                      className="focus:ring-blue-500 focus:border-blue-500 block w-full pr-12 sm:text-sm border-gray-300 rounded-md"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Loan Term
                  </label>
                  <select
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    <option value="30">30 years</option>
                    <option value="20">20 years</option>
                    <option value="15">15 years</option>
                    <option value="10">10 years</option>
                  </select>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Monthly Payment</h3>
                <p className="mt-2 text-3xl font-bold text-[#4C924D]">
                  ${calculateMonthlyPayment()}
                </p>
                <div className="mt-4">
                  <button className="w-full bg-[#4C924D] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                    Get Pre-Qualified
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compare Rates */}
        {selectedTab === 'rates' && (
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Compare Mortgage Rates</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Enter your ZIP code"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Loan Type
                  </label>
                  <select
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    <option value="conventional">Conventional</option>
                    <option value="fha">FHA</option>
                    <option value="va">VA</option>
                    <option value="jumbo">Jumbo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Credit Score
                  </label>
                  <select
                    value={creditScore}
                    onChange={(e) => setCreditScore(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    <option value="800">Excellent (800+)</option>
                    <option value="700">Good (700-799)</option>
                    <option value="600">Fair (600-699)</option>
                    <option value="500">Poor (500-599)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Home Purpose
                  </label>
                  <select
                    value={homePurpose}
                    onChange={(e) => setHomePurpose(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    <option value="buy">Buy a Home</option>
                    <option value="refinance">Refinance</option>
                  </select>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Current Rates</h3>
                <div className="mt-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">30-Year Fixed</span>
                    <span className="font-semibold">3.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">15-Year Fixed</span>
                    <span className="font-semibold">2.875%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">FHA 30-Year Fixed</span>
                    <span className="font-semibold">3.25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">VA 30-Year Fixed</span>
                    <span className="font-semibold">3.125%</span>
                  </div>
                </div>
                <div className="mt-6">
                  <button className="w-full bg-[#4C924D] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                    Get Personalized Rates
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Find a Lender */}
        {selectedTab === 'lenders' && (
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Find a Lender</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Top-Rated Lenders</h3>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">ABC Mortgage</p>
                      <p className="text-sm text-gray-600">4.8/5 (1,234 reviews)</p>
                    </div>
                    <button className="text-[#4C924D] hover:text-[#3d7a3e]">Contact</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">XYZ Home Loans</p>
                      <p className="text-sm text-gray-600">4.7/5 (987 reviews)</p>
                    </div>
                    <button className="text-[#4C924D] hover:text-[#3d7a3e]">Contact</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">123 Mortgage Co.</p>
                      <p className="text-sm text-gray-600">4.6/5 (756 reviews)</p>
                    </div>
                    <button className="text-[#4C924D] hover:text-[#3d7a3e]">Contact</button>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Lender Matching</h3>
                <p className="mt-2 text-gray-600">
                  Get matched with lenders based on your loan preferences and needs.
                </p>
                <button className="mt-4 w-full bg-[#4C924D] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                  Find My Match
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Pre-Qualification</h3>
                <p className="mt-2 text-gray-600">
                  Get pre-qualified in minutes and receive offers from multiple lenders.
                </p>
                <button className="mt-4 w-full bg-[#4C924D] text-white rounded-md py-2 px-4 hover:bg-blue-700 transition duration-150">
                  Get Pre-Qualified
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loan Education */}
        {selectedTab === 'education' && (
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Loan Education Center</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <DocumentTextIcon className="h-8 w-8 text-[#4C924D]" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">Getting Started</h3>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600">How to get a mortgage</li>
                  <li className="text-gray-600">Types of loans</li>
                  <li className="text-gray-600">Credit scores and mortgages</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <CalculatorIcon className="h-8 w-8 text-[#4C924D]" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">Calculators</h3>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600">Affordability Calculator</li>
                  <li className="text-gray-600">Refinance Calculator</li>
                  <li className="text-gray-600">Down Payment Calculator</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <ClipboardDocumentCheckIcon className="h-8 w-8 text-[#4C924D]" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">Guides</h3>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600">Step-by-step mortgage process</li>
                  <li className="text-gray-600">Closing costs explained</li>
                  <li className="text-gray-600">What not to do during underwriting</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resources Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-gray-900">Mortgage Resources</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">First-Time Buyer Guide</h3>
              <p className="mt-2 text-gray-600">
                Everything you need to know about buying your first home.
              </p>
              <Link to="/first-time-buyer" className="mt-4 text-[#4C924D] hover:text-[#3d7a3e]">
                Learn more →
              </Link>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Refinancing</h3>
              <p className="mt-2 text-gray-600">
                Explore your options to refinance your current mortgage.
              </p>
              <Link to="/refinancing" className="mt-4 text-[#4C924D] hover:text-[#3d7a3e]">
                View options →
              </Link>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Loan Types</h3>
              <p className="mt-2 text-gray-600">
                Compare different types of mortgages and loans.
              </p>
              <Link to="/loan-types" className="mt-4 text-[#4C924D] hover:text-[#3d7a3e]">
                Compare →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeLoans; 