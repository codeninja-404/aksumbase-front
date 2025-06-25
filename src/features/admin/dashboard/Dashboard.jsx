import {
  Alert,
  Avatar,
  Button,
  Card,
  Col,
  Row,
  Timeline,
  Typography,
} from "antd";
import { DollarSign, Home, User, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { apiRequest } from "../../../lib/apiRequest";

const { Title, Text } = Typography;

const Dashboard = () => {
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
      value: `$ ${Number(stats?.totalRevenue || 0).toLocaleString()}`,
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
