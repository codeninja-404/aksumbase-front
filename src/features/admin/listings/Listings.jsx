import { useState, useEffect } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import {
  UserGroupIcon,
  HomeIcon,
  DocumentCheckIcon,
  StarIcon,
  ShieldCheckIcon,
  PencilIcon,
  TrashIcon,
  ArchiveBoxIcon,
} from "@heroicons/react/24/outline";

const Listings = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await apiRequest.get("/admin/users");
        if (response.data.success) {
          setUsers(response.data.data);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load users");
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const tabs = [
    { id: "users", name: "User Accounts", icon: UserGroupIcon },
    { id: "agents", name: "Agent Directory", icon: HomeIcon },
    { id: "fsbo", name: "FSBO Listings", icon: DocumentCheckIcon },
  ];

  const filters = {
    userType: ["All Types", "Buyer", "Seller", "Agent"],
    status: ["All Status", "Active", "Pending", "Suspended"],
    city: ["All Cities", "Zurich", "Geneva", "Basel"],
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-[#E91D24] p-4">{error}</div>;
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="border-b border-[#416577]/20">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? "border-[#4C924D] text-[#4C924D]"
                  : "border-transparent text-[#416577]/60 hover:text-[#416577] hover:border-[#416577]/30"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Object.entries(filters).map(([key, options]) => (
            <div key={key}>
              <label
                htmlFor={key}
                className="block text-sm font-medium text-[#416577]"
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </label>
              <select
                id={key}
                name={key}
                className="mt-1 block w-full rounded-md border-[#416577]/20 py-2 pl-3 pr-10 text-base focus:border-[#4C924D] focus:outline-none focus:ring-[#4C924D] sm:text-sm"
              >
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-[#416577]">
            {activeTab === "users" && "User Accounts"}
            {activeTab === "agents" && "Agent Directory"}
            {activeTab === "fsbo" && "FSBO Listings"}
          </h3>
        </div>
        <div className="border-t border-[#416577]/20">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#416577]/20">
              <thead className="bg-[#416577]/5">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
                  >
                    User
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
                  >
                    Created At
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2 text-left text-xs font-medium text-[#416577] uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#416577]/20">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={user.username}
                              className="h-10 w-10 rounded-full"
                            />
                          ) : (
                            <UserGroupIcon className="h-10 w-10 text-[#416577]/40" />
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-[#416577]">
                            {user.username}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#416577]/60">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#416577]/60">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-[#E1C521] hover:text-[#E1C521]/80">
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button className="text-[#E91D24] hover:text-[#E91D24]/80">
                          <TrashIcon className="h-5 w-5" />
                        </button>
                        <button className="text-[#416577] hover:text-[#416577]/80">
                          <ArchiveBoxIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#4C924D] hover:bg-[#4C924D]/90">
              <ShieldCheckIcon className="h-5 w-5 mr-2" />
              Verify Selected
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#E91D24] hover:bg-[#E91D24]/90">
              <TrashIcon className="h-5 w-5 mr-2" />
              Delete Selected
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#416577] hover:bg-[#416577]/90">
              <ArchiveBoxIcon className="h-5 w-5 mr-2" />
              Archive Selected
            </button>
          </div>
          <div className="text-sm text-[#416577]/60">
            Showing {users.length} entries
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listings;
