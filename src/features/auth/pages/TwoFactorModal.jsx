import React, { useState } from "react";
import { Input, Button, message } from "antd";

import { useSearchParams, useNavigate } from "react-router-dom";
import apiRequest from "../../../lib/apiRequest";
import { AuthContext } from "../../../context/AuthContext";

const TwoFactorForm = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const [otp, setOtp] = useState("");
  const [verifying, setVerifying] = useState(false);
  const navigate = useNavigate();

  const handleVerify = async () => {
    if (!email) {
      message.error("Email not found in URL");
      return;
    }

    setVerifying(true);
    try {
      const res = await apiRequest.post("/authentication/verify-2fa", {
        email,
        otp,
      });

      if (res.data.success) {
        message.success("2FA verified!");
        localStorage.setItem("token", res.data.payload.token);
        const userData = {
          id: res?.data?.payload?._id,
          email: res?.data?.payload?.email,
          username: res?.data?.payload?.name,
          role: res?.data?.payload?.role,
          status: res?.data?.payload?.status,
        };
        localStorage.setItem("user", JSON.stringify(userData));
        navigate("/");
        location.reload();
      } else {
        message.error("Invalid code!");
      }
    } catch (err) {
      message.error(err?.response?.data?.message || "Verification failed");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mt-6 max-w-md mx-auto">
      <h2 className="text-lg font-semibold text-gray-800">
        Two-Factor Authentication
      </h2>
      <p className="text-gray-600">
        A 6-digit verification code was sent to <strong>{email}</strong>.
      </p>
      <Input
        placeholder="Enter 6-digit code"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        maxLength={6}
      />
      <Button
        type="primary"
        onClick={handleVerify}
        loading={verifying}
        block
        className="mt-4"
      >
        Verify Code
      </Button>
    </div>
  );
};

export default TwoFactorForm;
