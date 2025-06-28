import { useState, useEffect, useMemo } from "react";
import { apiRequest } from "../../../lib/apiRequest";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import {
  UserIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

const ROLE_TABS = [
  { key: "all", label: "All" },
  { key: "admin", label: "Admin" },
  { key: "agent", label: "Agent" },
  { key: "user", label: "User" },
];

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const getRoleBadgeColor = (role) => {
  switch (role) {
    case "admin":
      return "bg-green-100 text-green-800";
    case "agent":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (activeTab !== "all") params.append("role", activeTab);
        if (search) params.append("search", search);
        const res = await apiRequest.get(`/users?${params.toString()}`);
        setUsers(res.data.data || []);
      } catch (err) {
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [activeTab, search]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
    setSelectedUsers([]);
  }, [activeTab, search, pageSize]);

  // Filtering by role tab AND search (sort exact matches to top)
  const filteredUsers = useMemo(() => {
    let filtered = users;
    if (activeTab !== "all") {
      filtered = filtered.filter((u) => u.role === activeTab);
    }
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered
        .filter(
          (u) =>
            u.username?.toLowerCase().includes(s) ||
            u.email?.toLowerCase().includes(s)
        )
        .sort((a, b) => {
          if (a.username?.toLowerCase() === s || a.email?.toLowerCase() === s)
            return -1;
          if (b.username?.toLowerCase() === s || b.email?.toLowerCase() === s)
            return 1;
          return 0;
        });
    }
    return filtered;
  }, [users, activeTab, search]);

  // Pagination logic (on filtered users)
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, page, pageSize]);

  // Bulk actions
  const handleBulkRole = async (role) => {
    if (!selectedUsers.length) return;
    const confirm = await Swal.fire({
      title: `Change role to ${role}?`,
      text: `Are you sure you want to change the role of ${selectedUsers.length} users?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, change",
    });
    if (confirm.isConfirmed) {
      try {
        await Promise.all(
          selectedUsers.map((id) =>
            apiRequest.put(`/users/${id}/role`, { role })
          )
        );
        toast.success("Roles updated");
        setSelectedUsers([]);
        // Refresh users
        const params = new URLSearchParams();
        if (activeTab !== "all") params.append("role", activeTab);
        if (search) params.append("search", search);
        const res = await apiRequest.get(`/users?${params.toString()}`);
        setUsers(res.data.data || []);
      } catch {
        toast.error("Failed to update roles");
      }
    }
  };

  const handleBulkDelete = async () => {
    if (!selectedUsers.length) return;
    const confirm = await Swal.fire({
      title: "Delete users?",
      text: `Are you sure you want to delete ${selectedUsers.length} users?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });
    if (confirm.isConfirmed) {
      try {
        await Promise.all(
          selectedUsers.map((id) => apiRequest.delete(`/users/${id}`))
        );
        toast.success("Users deleted");
        setSelectedUsers([]);
        // Refresh users
        const params = new URLSearchParams();
        if (activeTab !== "all") params.append("role", activeTab);
        if (search) params.append("search", search);
        const res = await apiRequest.get(`/users?${params.toString()}`);
        setUsers(res.data.data || []);
      } catch {
        toast.error("Failed to delete users");
      }
    }
  };

  // Row selection
  const handleSelectAll = (checked) => {
    setSelectedUsers(checked ? paginatedUsers.map((u) => u.id) : []);
  };
  const handleSelectOne = (id, checked) => {
    setSelectedUsers(
      checked
        ? [...selectedUsers, id]
        : selectedUsers.filter((uid) => uid !== id)
    );
  };

  // Table row
  const renderRow = (user) => (
    <tr key={user.id} className="hover:bg-gray-50">
      <td className="px-4 py-2 text-center">
        <input
          type="checkbox"
          checked={selectedUsers.includes(user.id)}
          onChange={(e) => handleSelectOne(user.id, e.target.checked)}
        />
      </td>
      <td className="px-4 py-2 flex items-center gap-2">
        <img
          src={
            user.avatar || `https://ui-avatars.com/api/?name=${user.username}`
          }
          alt=""
          className="h-8 w-8 rounded-full border"
        />
        <span className="font-medium">{user.username}</span>
      </td>
      <td className="px-4 py-2">{user.email}</td>
      <td className="px-4 py-2">
        <span
          className={`px-2 py-1 rounded text-xs font-semibold ${getRoleBadgeColor(
            user.role
          )}`}
        >
          {user.role}
        </span>
      </td>
      <td className="px-4 py-2">
        {new Date(user.createdAt).toLocaleDateString()}
      </td>
    </tr>
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Filter Bar */}
      <div className="bg-white rounded-lg shadow p-4 flex flex-wrap gap-4 items-center mb-4">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-2 top-2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email"
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full"
            />
          </div>
        </div>
        <button
          className="ml-auto px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
          onClick={() => {
            setSearch("");
            setActiveTab("all");
          }}
        >
          Reset Filters
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b mb-4">
        {ROLE_TABS.map((tab) => (
          <button
            key={tab.key}
            className={`px-4 py-2 -mb-px border-b-2 font-medium focus:outline-none ${
              activeTab === tab.key
                ? "border-[#1677ff] text-[#1677ff] bg-white"
                : "border-transparent text-gray-500 bg-gray-50"
            }`}
            onClick={() => {
              setActiveTab(tab.key);
              setSelectedUsers([]);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bulk Actions */}
      <div className="flex gap-2 mb-4">
        <button
          className="flex items-center px-4 py-2 bg-green-500 text-white rounded disabled:opacity-50"
          disabled={!selectedUsers.length}
          onClick={() => handleBulkRole("admin")}
          title="Make Admin"
        >
          <ShieldCheckIcon className="h-5 w-5 mr-1" /> Admin
        </button>
        <button
          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          disabled={!selectedUsers.length}
          onClick={() => handleBulkRole("agent")}
          title="Make Agent"
        >
          <UserGroupIcon className="h-5 w-5 mr-1" /> Agent
        </button>
        <button
          className="flex items-center px-4 py-2 bg-gray-500 text-white rounded disabled:opacity-50"
          disabled={!selectedUsers.length}
          onClick={() => handleBulkRole("user")}
          title="Make User"
        >
          <UserIcon className="h-5 w-5 mr-1" /> User
        </button>
        <button
          className="flex items-center px-4 py-2 bg-red-500 text-white rounded disabled:opacity-50"
          disabled={!selectedUsers.length}
          onClick={handleBulkDelete}
          title="Delete Selected"
        >
          <TrashIcon className="h-5 w-5 mr-1" /> Delete
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <div className="flex items-center justify-between px-4 pt-4">
          <div>
            <span className="text-sm text-gray-600">
              Showing {paginatedUsers.length} of {users.length} users
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-center">
                <input
                  type="checkbox"
                  checked={
                    selectedUsers.length === paginatedUsers.length &&
                    paginatedUsers.length > 0
                  }
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  indeterminate={
                    selectedUsers.length > 0 &&
                    selectedUsers.length < paginatedUsers.length
                  }
                />
              </th>
              <th className="px-4 py-2 text-left">User</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Role</th>
              <th className="px-4 py-2 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-8">
                  Loading...
                </td>
              </tr>
            ) : paginatedUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8">
                  No users found.
                </td>
              </tr>
            ) : (
              paginatedUsers.map(renderRow)
            )}
          </tbody>
        </table>
        {/* Pagination Controls */}
        <div className="flex items-center justify-between px-4 py-2 border-t bg-gray-50">
          <div>
            <span className="text-sm text-gray-600">
              Page {page} of {totalPages}
            </span>
          </div>
          <div className="flex gap-1">
            <button
              className="px-2 py-1 rounded border text-sm"
              disabled={page === 1}
              onClick={() => setPage(1)}
            >
              First
            </button>
            <button
              className="px-2 py-1 rounded border text-sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <button
              className="px-2 py-1 rounded border text-sm"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
            <button
              className="px-2 py-1 rounded border text-sm"
              disabled={page === totalPages}
              onClick={() => setPage(totalPages)}
            >
              Last
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
