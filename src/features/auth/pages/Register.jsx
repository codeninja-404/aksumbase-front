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
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../../assets/images/AksumBase_logo.png";
import { AuthContext } from "../../../context/AuthContext";
import GoogleLoginCompo from "./GoogleLogin";
const { Title, Paragraph } = Typography;

const Register = () => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const activeTab = "user";
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    setError("");
    setLoading(true);

    const { username, email, password, phone } = values;
    const role = activeTab;

    try {
      const response = await register(
        email,
        password,
        username,
        role,
        phone || ""
      );

      if (response.success) {
        message.success(
          role === "user" ? "Registration Successful!" : "Request Submitted!",
          2
        );
        navigate("/");
        window.location.reload();
      } else {
        const errorMessage = response?.data?.message;
        setError(errorMessage);
      }
    } catch (error) {
      console.log(error);
      const errorMessage = error?.response?.data?.message || error.message;
      // message.error(`Registration Failed: ${errorMessage}`, 2);
      setError(errorMessage);
    } finally {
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
              Create your account
            </Title>
            <Paragraph className="!text-[#2e261d]/80">
              Already have an account?{" "}
              <Link to="/login" className="text-[#1e498c] hover:text-[#8cb4d4]">
                Sign in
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
                label="Username"
                name="username"
                rules={[
                  { required: true, message: "Please input your username!" },
                ]}
              >
                <Input id="username" placeholder="Enter your username" />
              </Form.Item>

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
                  {
                    min: 8,
                    message: "Password must be at least 8 characters!",
                  },
                ]}
              >
                <Input.Password
                  id="password"
                  autoComplete="new-password"
                  placeholder="Enter your password"
                />
              </Form.Item>

              {activeTab !== "user" && (
                <Form.Item
                  label="Phone"
                  name="phone"
                  rules={[
                    {
                      required: true,
                      message: "Please input your phone number!",
                    },
                  ]}
                >
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                  />
                </Form.Item>
              )}

              {error && (
                <Paragraph className="text-red-500 text-sm">{error}</Paragraph>
              )}

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  style={{ backgroundColor: "#1e498c", borderColor: "#1e498c" }}
                  className="hover:bg-[#1e498c]/90"
                >
                  {loading
                    ? "Submitting..."
                    : activeTab === "user"
                    ? "Create Account"
                    : `Request Access as ${
                        activeTab?.charAt(0)?.toUpperCase() + activeTab.slice(1)
                      }`}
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

export default Register;
