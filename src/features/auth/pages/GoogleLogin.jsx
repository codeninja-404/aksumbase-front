import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import apiRequest from "../../../lib/apiRequest";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function GoogleLoginCompo({ role = null }) {
  const navigate = useNavigate();

  const handleGoogleLogin = async (userInfo) => {
    try {
      const { email, name, picture } = userInfo;

      const res = await apiRequest.post(`/auth/login/google`, {
        email,
        displayName: name,
        avatar: picture,
        role,
      });
      localStorage.setItem("token", res.data.token);

      console.log(res);

      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/");
      location.reload();
    } catch (error) {
      console.error("Google login error:", error);
      Swal.fire({
        icon: "error",
        title: "Login Failed!",
        text: error?.response?.data?.message || "Something went wrong.",
      });
    }
  };

  return (
    <div className="mt-3 flex justify-center items-center">
      <GoogleLogin
        onSuccess={(credentialRes) =>
          handleGoogleLogin(jwtDecode(credentialRes.credential))
        }
      />
    </div>
  );
}

export default GoogleLoginCompo;
