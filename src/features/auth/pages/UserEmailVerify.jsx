import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { Button, Spin, Typography } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import apiRequest from "../../../lib/apiRequest";

const { Title, Paragraph } = Typography;

function UserEmailVerify() {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(""); // "success" | "error"
  const [msg, setMsg] = useState("");
  const [token, setToken] = useState(""); // store JWT if needed
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // useEffect(() => {
  //   const tokenParam = searchParams.get("token");

  //   if (!tokenParam) {
  //     setLoading(false);
  //     setStatus("error");
  //     setMsg("Invalid or missing token.");
  //     return;
  //   }

  //   const verifyUserEmail = async () => {
  //     try {
  //       const res = await apiRequest.get(
  //         `/authentication/user-verify?token=${tokenParam}`
  //       );

  //       const data = await res.json(); // parse JSON instead of text

  //       if (!res.ok || !data.success) {
  //         setStatus("error");
  //         setMsg(data.message || "Token expired or invalid.");
  //       } else {
  //         setStatus("success");
  //         setMsg(data.message || "Your email has been verified successfully!");
  //         setToken(data.token); // store the JWT if needed for further use
  //       }
  //     } catch (error) {
  //       console.error("Email verification error:", error);
  //       setStatus("error");
  //       setMsg("Something went wrong. Please try again later.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   verifyUserEmail();
  // }, [searchParams]);
  useEffect(() => {
    const tokenParam = searchParams.get("token");

    if (!tokenParam) {
      setLoading(false);
      setStatus("error");
      setMsg("Invalid or missing token.");
      return;
    }

    const verifyUserEmail = async () => {
      try {
        const res = await apiRequest.get(
          `/authentication/user-verify?token=${tokenParam}`
        );

        const data = res.data; // <-- Axios style

        if (!data.success) {
          setStatus("error");
          setMsg(data.message || "Token expired or invalid.");
        } else {
          setStatus("success");
          setMsg(data.message || "Your email has been verified successfully!");
          setToken(data.token);
        }
      } catch (error) {
        console.error("Email verification error:", error);
        setStatus("error");
        setMsg(
          error.response?.data?.message ||
            "Something went wrong. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyUserEmail();
  }, [searchParams]);

  const handleLoginRedirect = () => {
    // Optionally save token to localStorage or state if needed
    if (token) {
      localStorage.setItem("authToken", token);
    }
    navigate("/login");
  };

  const handleHomeRedirect = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      {loading ? (
        <Spin size="large" tip="Verifying your email..." />
      ) : (
        <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-md w-full space-y-6">
          <Title level={3} className="flex items-center justify-center gap-2">
            {status === "success" ? (
              <CheckCircleOutlined style={{ color: "#4CAF50" }} />
            ) : (
              <CloseCircleOutlined style={{ color: "#F44336" }} />
            )}
            {status === "success" ? "Email Verified" : "Verification Failed"}
          </Title>

          <Paragraph className="text-gray-700">{msg}</Paragraph>

          <div className="flex justify-center gap-4">
            {status === "success" && (
              <Button type="primary" onClick={handleLoginRedirect}>
                Go to Login
              </Button>
            )}
            <Button
              type="default"
              onClick={handleHomeRedirect}
              icon={<HomeOutlined />}
            >
              Back to Home
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserEmailVerify;
