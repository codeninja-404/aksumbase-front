import apiRequest from "../../../lib/apiRequest";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function GoogleLoginCompo() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const res = await apiRequest.get(`auth/google`);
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
      <button
        className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-md shadow hover:shadow-md transition duration-300"
        onClick={() => handleGoogleLogin()}
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          className="w-5 h-5"
        />
        <span className="text-sm font-medium text-gray-700">
          Sign in with Google
        </span>
      </button>
    </div>
  );
}

export default GoogleLoginCompo;
