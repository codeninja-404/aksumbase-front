// import { useState, useEffect, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { apiRequest } from "../../../lib/apiRequest";
// import { AuthContext } from "../../../context/AuthContext";
// import {
//   UserGroupIcon,
//   HomeIcon,
//   FlagIcon,
//   CurrencyDollarIcon,
//   BellIcon,
//   ShieldCheckIcon,
//   ChartBarIcon,
//   EnvelopeIcon,
//   UserCircleIcon,
// } from "@heroicons/react/24/outline";
// import { toast } from "react-toastify";

// const Dashboard = () => {
//   const { isAdmin } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     totalPosts: 0,
//     recentPosts: [],
//     recentUsers: [],
//     flaggedContent: 0,
//     revenue: 0,
//   });

//   useEffect(() => {
//     if (!isAdmin) {
//       navigate("/");
//       return;
//     }

//     const fetchDashboardData = async () => {
//       try {
//         const [usersResponse = [], statsResponse = []] = await Promise.all([
//           apiRequest.get("/users"),
//           apiRequest.get("/users/dashboard"),
//         ]);

//         if (usersResponse.data.success) {
//           setUsers(usersResponse.data.data);
//         }

//         if (statsResponse.data.success) {
//           setStats(statsResponse.data.data);
//         }
//       } catch (err) {
//         console.error("Error fetching dashboard data:", err);
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, [isAdmin, navigate]);

//   const dashboardStats = [
//     {
//       name: "Total Users",
//       value: stats.totalUsers,
//       icon: UserGroupIcon,
//     },
//     {
//       name: "Total Listings",
//       value: stats.totalPosts,
//       icon: HomeIcon,
//     },
//     {
//       name: "Flagged Content",
//       value:
//         typeof stats.flaggedContent === "number" ? stats.flaggedContent : 2,
//       icon: FlagIcon,
//     },
//     {
//       name: "Revenue",
//       value: `$ ${Number(stats.revenue || 51378).toLocaleString()}`,
//       icon: CurrencyDollarIcon,
//     },
//   ];

//   if (!isAdmin) {
//     toast.error("You are not authorized to access this page");
//     return null;
//   }

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return <div className="text-center text-[#E91D24] p-4">{error}</div>;
//   }

//   return (
//     <div className="space-y-6">
//       {/* Home Link */}
//       <div className="flex justify-end">
//         <Link
//           to="/"
//           className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#416577] shadow-sm ring-1 ring-inset ring-[#416577]/20 hover:bg-[#416577]/5"
//         >
//           <HomeIcon className="h-5 w-5 mr-2" />
//           Go to Home
//         </Link>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//         {dashboardStats.map((stat) => (
//           <div
//             key={stat.name}
//             className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6 sm:py-6"
//           >
//             <dt>
//               <div className="absolute rounded-md bg-[#4C924D] p-3">
//                 <stat.icon className="h-6 w-6 text-white" aria-hidden="true" />
//               </div>
//               <p className="ml-16 truncate text-sm font-medium text-[#416577]">
//                 {stat.name}
//               </p>
//             </dt>
//             <dd className="ml-16 flex items-baseline">
//               <p className="text-2xl font-semibold text-[#416577]">
//                 {stat.value}
//               </p>
//               <p
//                 className={`ml-2 flex items-baseline text-sm font-semibold ${
//                   stat.changeType === "increase"
//                     ? "text-[#4C924D]"
//                     : "text-[#E91D24]"
//                 }`}
//               >
//                 {stat.change}
//               </p>
//             </dd>
//           </div>
//         ))}
//       </div>

//       {/* Recent Users Section */}
//       <div className="overflow-hidden rounded-lg bg-white shadow">
//         <div className="p-6">
//           <h2 className="text-lg font-medium text-[#416577]">Recent Users</h2>
//           <div className="mt-6 flow-root">
//             <ul role="list" className="-mb-8">
//               {stats.recentUsers.map((user, idx) => (
//                 <li key={user.id}>
//                   <div className="relative pb-8">
//                     {idx !== stats.recentUsers.length - 1 ? (
//                       <span
//                         className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-[#416577]/20"
//                         aria-hidden="true"
//                       />
//                     ) : null}
//                     <div className="relative flex space-x-3">
//                       <div>
//                         <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4C924D]/10 ring-8 ring-white">
//                           {user.avatar ? (
//                             <img
//                               src={user.avatar}
//                               alt={user.username}
//                               className="h-8 w-8 rounded-full"
//                             />
//                           ) : (
//                             <UserCircleIcon className="h-5 w-5 text-[#4C924D]" />
//                           )}
//                         </span>
//                       </div>
//                       <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
//                         <div>
//                           <p className="text-sm text-[#416577]">
//                             {user.username}
//                           </p>
//                           <p className="text-sm text-[#416577]/60">
//                             {user.email}
//                           </p>
//                         </div>
//                         <div className="whitespace-nowrap text-right text-sm text-[#416577]/60">
//                           <time dateTime={user.createdAt}>
//                             {new Date(user.createdAt).toLocaleDateString()}
//                           </time>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* Recent Listings Section */}
//       <div className="overflow-hidden rounded-lg bg-white shadow">
//         <div className="p-6">
//           <h2 className="text-lg font-medium text-[#416577]">
//             Recent Listings
//           </h2>
//           <div className="mt-6 flow-root">
//             <ul role="list" className="-mb-8">
//               {stats.recentPosts.map((post, idx) => (
//                 <li key={post.id}>
//                   <div className="relative pb-8">
//                     {idx !== stats.recentPosts.length - 1 ? (
//                       <span
//                         className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-[#416577]/20"
//                         aria-hidden="true"
//                       />
//                     ) : null}
//                     <div className="relative flex space-x-3">
//                       <div>
//                         <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4C924D]/10 ring-8 ring-white">
//                           <HomeIcon className="h-5 w-5 text-[#4C924D]" />
//                         </span>
//                       </div>
//                       <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
//                         <div>
//                           <p className="text-sm text-[#416577]">{post.title}</p>
//                           <p className="text-sm text-[#416577]/60">
//                             {post.type === "rent" ? "For Rent" : "For Sale"} -{" "}
//                             {post.address}
//                           </p>
//                         </div>
//                         <div className="whitespace-nowrap text-right text-sm text-[#416577]/60">
//                           <time dateTime={post.createdAt}>
//                             {new Date(post.createdAt).toLocaleDateString()}
//                           </time>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="overflow-hidden rounded-lg bg-white shadow">
//         <div className="p-6">
//           <h2 className="text-lg font-medium text-[#416577]">Quick Actions</h2>
//           <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             <Link to="/admin/moderation">
//               <button
//                 type="button"
//                 className="inline-flex items-center justify-center rounded-md border border-transparent bg-[#4C924D] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#4C924D]/90 focus:outline-none focus:ring-2 focus:ring-[#4C924D] focus:ring-offset-2"
//               >
//                 <ShieldCheckIcon className="mr-2 h-5 w-5" />
//                 Moderate Content
//               </button>
//             </Link>
//             <Link to="/admin/listings">
//               <button
//                 type="button"
//                 className="inline-flex items-center justify-center rounded-md border border-transparent bg-[#E1C521] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#E1C521]/90 focus:outline-none focus:ring-2 focus:ring-[#E1C521] focus:ring-offset-2"
//               >
//                 <ChartBarIcon className="mr-2 h-5 w-5" />
//                 View Reports
//               </button>
//             </Link>

//             <Link to="/admin/users">
//               <button
//                 type="button"
//                 className="inline-flex items-center justify-center rounded-md border border-transparent bg-[#416577] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#416577]/90 focus:outline-none focus:ring-2 focus:ring-[#416577] focus:ring-offset-2"
//               >
//                 <UserCircleIcon className="mr-2 h-5 w-5" />
//                 Manage Users
//               </button>
//             </Link>
//             <Link to="/admin/newsletter">
//               <button
//                 type="button"
//                 className="inline-flex items-center justify-center rounded-md border border-transparent bg-[#4C924D] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#4C924D]/90 focus:outline-none focus:ring-2 focus:ring-[#4C924D] focus:ring-offset-2"
//               >
//                 <EnvelopeIcon className="mr-2 h-5 w-5" />
//                 Create Newsletter
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { Users, Home, DollarSign, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { apiRequest } from "../../../lib/apiRequest";
import {
  Card,
  Row,
  Col,
  Button,
  Alert,
  Typography,
  Timeline,
  Avatar,
} from "antd";

const { Title, Text } = Typography;

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    recentListing: [],
    recentUsers: [],
    flaggedContent: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse] = await Promise.all([
          apiRequest.get("/admin/dashboard"),
        ]);
        console.log(statsResponse?.data?.data, "statsResponse");

        if (statsResponse?.data?.success) {
          setStats(statsResponse.data.data);
        }
      } catch (err) {
        setError("Failed to load dashboard data");
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const dashboardStats = [
    {
      name: "Total Users",
      value: stats?.totalUsers,
      icon: Users,
    },
    {
      name: "Total Listings",
      value: stats?.totalProperties,
      icon: Home,
    },
    {
      name: "Revenue",
      value: `$ ${Number(stats?.totalRevenue || 51378).toLocaleString()}`,
      icon: DollarSign,
    },
  ];

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert message={error} type="error" showIcon style={{ margin: 16 }} />
    );
  }

  return (
    <div style={{ padding: 16, space: "1.5rem" }}>
      {/* Home Link */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 14,
        }}
      >
        <Link to="/">
          <Button
            size="small"
            icon={<Home size={16} />}
            style={{
              borderColor: "#41657733",
              color: "#416577",
              backgroundColor: "white",
            }}
          >
            Go to Home
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <Row gutter={[16, 16]} style={{ marginBottom: 0 }}>
        {dashboardStats.map((stat) => (
          <Col xs={24} sm={12} lg={8} key={stat.name}>
            <Card
              bordered
              className="shadow-sm"
              style={{ borderBottom: "2px solid #41657733", marginBottom: 14 }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    backgroundColor: "#4C924D",
                    padding: 12,
                    borderRadius: 8,
                    marginRight: 16,
                  }}
                >
                  <stat.icon size={24} color="white" />
                </div>
                <div>
                  <Text style={{ color: "#416577", fontSize: 14 }}>
                    {stat.name}
                  </Text>
                  <Title level={4} style={{ color: "#416577", margin: 0 }}>
                    {stat.value}
                  </Title>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Recent Users Section */}
      <Card
        title={
          <Title level={4} style={{ color: "#416577", margin: 0 }}>
            Recent Users
          </Title>
        }
        bordered
        className="shadow-sm"
        style={{ borderBottom: "2px solid #41657733", marginBottom: 14 }}
      >
        <Timeline
          items={stats.recentUsers.map((user) => ({
            dot: (
              <Avatar
                src={user.image}
                icon={!user.image && <User size={16} />}
                style={{ backgroundColor: "#4C924D1A", color: "#4C924D" }}
              />
            ),
            children: (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <Text style={{ color: "#416577", fontSize: 14 }}>
                    {user.username}
                  </Text>
                  <br />
                  <Text style={{ color: "#41657799", fontSize: 12 }}>
                    {user.email}
                  </Text>
                </div>
                <Text style={{ color: "#41657799", fontSize: 12 }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </Text>
              </div>
            ),
          }))}
        />
      </Card>

      {/* Recent Listings Section */}
      <Card
        title={
          <Title level={4} style={{ color: "#416577", margin: 0 }}>
            Recent Listings
          </Title>
        }
        bordered
        className="shadow-sm"
        style={{ borderBottom: "2px solid #41657733", marginBottom: 14 }}
      >
        <Timeline
          items={stats.recentListing.map((post) => ({
            dot: (
              <Avatar
                icon={<Home size={16} />}
                style={{ backgroundColor: "#4C924D1A", color: "#4C924D" }}
              />
            ),
            children: (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <Text style={{ color: "#416577", fontSize: 14 }}>
                    {post.title}
                  </Text>
                  <br />
                  <Text style={{ color: "#41657799", fontSize: 12 }}>
                    {post.type === "rent" ? "For Rent" : "For Sale"} -{" "}
                    {post.address}
                  </Text>
                </div>
                <Text style={{ color: "#41657799", fontSize: 12 }}>
                  {new Date(post.createdAt).toLocaleDateString()}
                </Text>
              </div>
            ),
          }))}
        />
      </Card>

      {/* Quick Actions */}
      {/* <Card
        title={<Title level={4} style={{ color: "#416577", margin: 0 }}>Quick Actions</Title>}
        bordered
        style={{
          borderColor: "#41657733",
          
        }}
      >
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Link to="/admin/moderation">
              <Button
                size="small"
                block
                style={{ backgroundColor: "#4C924D", color: "white" }}
                icon={<Shield size={16} />}
              >
                Moderate Content
              </Button>
            </Link>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Link to="/admin/listings">
              <Button
                size="small"
                block
                style={{ backgroundColor: "#E1C521", color: "white" }}
                icon={<BarChart2 size={16} />}
              >
                View Reports
              </Button>
            </Link>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Link to="/admin/users">
              <Button
                size="small"
                block
                style={{ backgroundColor: "#416577", color: "white" }}
                icon={<User size={16} />}
              >
                Manage Users
              </Button>
            </Link>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Link to="/admin/newsletter">
              <Button
                size="small"
                block
                style={{ backgroundColor: "#4C924D", color: "white" }}
                icon={<Mail size={16} />}
              >
                Create Newsletter
              </Button>
            </Link>
          </Col>
        </Row>
      </Card> */}
    </div>
  );
};

export default Dashboard;
