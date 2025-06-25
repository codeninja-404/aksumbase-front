import {
  Button,
  Col,
  Divider,
  Form,
  Input,
  message,
  Row,
  Typography,
} from "antd";
import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../../assets/images/AksumBase_logo.png";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";
import GoogleLoginCompo from "./GoogleLogin";
const { Title, Paragraph } = Typography;

const Login = () => {
  const location = useLocation();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const token = query.get("token");
    const role = query.get("role");
    const id = query.get("id");
    const username = query.get("username");
    const status = query.get("status");
    const email = query.get("email");
    const error = query.get("error");

    if (error) {
      console.error("Google login failed:", error);
      message.error("Login Failed!", 1.5);
    } else if (token && role && id && email && username && status) {
      console.log("Google login successful!");
      console.log("Token:", token);
      console.log("Role:", role);

      localStorage.setItem(
        "user",
        JSON.stringify({ id, username, email, role, status })
      );
      localStorage.setItem("token", token);

      message.success("Login Successful!", 1.5);
      navigate("/");
      window.location.reload();
    }
  }, [location, navigate]);

  const handleSubmit = async (values) => {
    setError("");
    setLoading(true);

    const { email, password } = values;

    try {
      const response = await apiRequest.post("/authentication/login", {
        email,
        password,
      });
      if (response?.data.step === "2fa") {
        return navigate(`/2fa-verify?email=${email}`);
      }
      const res = await login(email, password);

      if (res.success) {
        message.success("Login Successful!", 1.5);
        navigate("/");
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error.message;
      message.error(`Login Failed: ${errorMessage}`, 1.5);
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Row justify="center" style={{ width: "100%", maxWidth: 400 }}>
        <Col span={24}>
          <div className="text-center mb-8">
            <Link
              to="/"
              className="text-2xl font-bold flex justify-center items-center gap-2 text-[#1e498c]"
            >
              <img src={Logo} alt="AKSUMBASE" className="w-52" />
            </Link>
            <Title level={2} className="!mt-6 !text-[#2e261d]">
              Welcome back
            </Title>
            <Paragraph className="!text-[#2e261d]/80">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#1e498c] hover:text-[#8cb4d4]"
              >
                Sign up
              </Link>
            </Paragraph>
          </div>

          <div className="bg-white p-8 shadow rounded-lg">
            <Form
              form={form}
              onFinish={handleSubmit}
              layout="vertical"
              className="space-y-4"
            >
              <Form.Item
                label="Email Address"
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                  { type: "email", message: "Please enter a valid email!" },
                ]}
              >
                <Input
                  id="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                ]}
              >
                <Input.Password
                  id="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                />
              </Form.Item>

              {error && (
                <Paragraph className="text-red-500 text-sm">{error}</Paragraph>
              )}

              <Row justify="end" align="middle">
                <Col>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-[#1e498c] hover:text-[#8cb4d4]"
                  >
                    Forgot your password?
                  </Link>
                </Col>
              </Row>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  style={{ backgroundColor: "#1e498c", borderColor: "#1e498c" }}
                  className="hover:bg-[#1e498c]/90"
                >
                  {loading ? "Signing in..." : "Sign in"}
                </Button>
              </Form.Item>
            </Form>

            <Divider plain>
              <span className="text-[#2e261d] font-semibold">
                Or continue with:
              </span>
            </Divider>

            <GoogleLoginCompo />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Login;
