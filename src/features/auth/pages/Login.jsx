// // import { useState, useContext } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { AuthContext } from "../../../context/AuthContext";
// // import Swal from "sweetalert2";
// // import Logo from "../../../assets/images/AksumBase_logo.png";
// // import GoogleLoginCompo from "./GoogleLogin";
// // import apiRequest from "../../../lib/apiRequest";

// // const Login = () => {
// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const { login } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     const formData = new FormData(e.target);
// //     const email = formData.get("email");
// //     const password = formData.get("password");

// //     try {
// //       const response = await apiRequest.post("/authentication/login", {
// //         email,
// //         password,
// //       });
// //       if (response?.data.step === "2fa") {
// //         return navigate(`/2f-verify?email=${email}`);
// //       }
// //       const res = await login(email, password);

// //       if (res.success) {
// //         Swal.fire({
// //           icon: "success",
// //           title: "Login Successful!",
// //           timer: 1500,
// //           showConfirmButton: false,
// //         });
// //         navigate("/");
// //       }
// //     } catch (error) {
// //       Swal.fire({
// //         icon: "error",
// //         title: "Login Failed",
// //         text: error?.response?.data?.message || error.message,
// //       });
// //       setError(error?.response?.data?.message || error.message);
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
// //       <div className="sm:mx-auto sm:w-full sm:max-w-md">
// //         <Link
// //           to="/"
// //           className="text-2xl font-bold flex justify-center items-center gap-2 text-[#1e498c]"
// //         >
// //           <img src={Logo} alt="AKSUMBASE" className="w-72" />
// //         </Link>
// //         <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2e261d]">
// //           Welcome back
// //         </h2>
// //         <p className="mt-2 text-center text-sm text-[#2e261d]/80">
// //           Don't have an account?{" "}
// //           <Link
// //             to="/register"
// //             className="font-medium text-[#1e498c] hover:text-[#8cb4d4]"
// //           >
// //             Sign up
// //           </Link>
// //         </p>
// //       </div>

// //       <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
// //         <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
// //           <form className="space-y-6" onSubmit={handleSubmit}>
// //             <div>
// //               <label
// //                 htmlFor="email"
// //                 className="block text-sm font-medium text-[#2e261d]"
// //               >
// //                 Email Address
// //               </label>
// //               <div className="mt-1">
// //                 <input
// //                   id="email"
// //                   name="email"
// //                   type="email"
// //                   autoComplete="email"
// //                   required
// //                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
// //                 />
// //               </div>
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="password"
// //                 className="block text-sm font-medium text-[#2e261d]"
// //               >
// //                 Password
// //               </label>
// //               <div className="mt-1">
// //                 <input
// //                   id="password"
// //                   name="password"
// //                   type="password"
// //                   autoComplete="current-password"
// //                   required
// //                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
// //                 />
// //               </div>
// //             </div>
// //             {error && <p className="text-[#E91D24] text-sm">{error}</p>}

// //             <div className="flex items-center justify-between">
// //               <div className="flex items-center">
// //                 <input
// //                   id="remember-me"
// //                   name="rememberMe"
// //                   type="checkbox"
// //                   className="h-4 w-4 text-[#1e498c] focus:ring-[#2e4500] border-[#8cb4d4]/20 rounded"
// //                 />
// //                 <label
// //                   htmlFor="remember-me"
// //                   className="ml-2 block text-sm text-[#2e261d]"
// //                 >
// //                   Remember me
// //                 </label>
// //               </div>

// //               <div className="text-sm">
// //                 <Link
// //                   to="/forgot-password"
// //                   className="font-medium text-[#1e498c] hover:text-[#8cb4d4]"
// //                 >
// //                   Forgot your password?
// //                 </Link>
// //               </div>
// //             </div>

// //             <div>
// //               <button
// //                 type="submit"
// //                 disabled={loading}
// //                 className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] disabled:opacity-50"
// //               >
// //                 {loading ? "Signing in..." : "Sign in"}
// //               </button>
// //             </div>
// //           </form>
// //           <div className="mt-6">
// //             <div className="relative">
// //               <div className="absolute inset-0 flex items-center">
// //                 <div className="w-full border-t border-[#8cb4d4]/20" />
// //               </div>
// //               <div className="relative flex justify-center text-sm">
// //                 <span className="px-2 bg-white font-semibold text-[#2e261d]">
// //                   Or continue with:
// //                 </span>
// //               </div>
// //             </div>
// //             <GoogleLoginCompo />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;

// import { useContext, useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Logo from "../../../assets/images/AksumBase_logo.png";
// import { AuthContext } from "../../../context/AuthContext";
// import apiRequest from "../../../lib/apiRequest";
// import GoogleLoginCompo from "./GoogleLogin";

// const Login = () => {
//   const location = useLocation();
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const query = new URLSearchParams(location.search);
//     const token = query.get("token");
//     const role = query.get("role");
//     const id = query.get("id");
//     const username = query.get("username");
//     const status = query.get("status");
//     const email = query.get("email");
//     const error = query.get("error");

//     if (error) {
//       console.error("Google login failed:", error);
//       Swal.fire({
//         icon: "error",
//         title: "Login Failed!",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } else if (token && role && id && email && username && status) {
//       console.log("Google login successful!");
//       console.log("Token:", token);
//       console.log("Role:", role);

//       // ✅ Convert object to string before storing
//       localStorage.setItem(
//         "user",
//         JSON.stringify({ id, username, email, role, status })
//       );
//       localStorage.setItem("token", token);

//       Swal.fire({
//         icon: "success",
//         title: "Login Successful!",
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       navigate("/");
//     }
//   }, [location, navigate]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     const formData = new FormData(e.target);
//     const email = formData.get("email");
//     const password = formData.get("password");

//     try {
//       const response = await apiRequest.post("/authentication/login", {
//         email,
//         password,
//       });
//       if (response?.data.step === "2fa") {
//         return navigate(`/2f-verify?email=${email}`);
//       }
//       const res = await login(email, password);

//       if (res.success) {
//         Swal.fire({
//           icon: "success",
//           title: "Login Successful!",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//         navigate("/");
//       }
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Login Failed",
//         text: error?.response?.data?.message || error.message,
//       });
//       setError(error?.response?.data?.message || error.message);
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
//       <div className="sm:mx-auto sm:w-full sm:max-w-md">
//         <Link
//           to="/"
//           className="text-2xl font-bold flex justify-center items-center gap-2 text-[#1e498c]"
//         >
//           <img src={Logo} alt="AKSUMBASE" className="w-72" />
//         </Link>
//         <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2e261d]">
//           Welcome back
//         </h2>
//         <p className="mt-2 text-center text-sm text-[#2e261d]/80">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="font-medium text-[#1e498c] hover:text-[#8cb4d4]"
//           >
//             Sign up
//           </Link>
//         </p>
//       </div>

//       <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
//         <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
//           <form className="space-y-6" onSubmit={handleSubmit}>
//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-[#2e261d]"
//               >
//                 Email Address
//               </label>
//               <div className="mt-1">
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
//                 />
//               </div>
//             </div>

//             <div>
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-medium text-[#2e261d]"
//               >
//                 Password
//               </label>
//               <div className="mt-1">
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   autoComplete="current-password"
//                   required
//                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
//                 />
//               </div>
//             </div>
//             {error && <p className="text-[#E91D24] text-sm">{error}</p>}

//             <div className="flex items-center justify-between">
//               <div className="flex items-center">
//                 <input
//                   id="remember-me"
//                   name="rememberMe"
//                   type="checkbox"
//                   className="h-4 w-4 text-[#1e498c] focus:ring-[#2e4500] border-[#8cb4d4]/20 rounded"
//                 />
//                 <label
//                   htmlFor="remember-me"
//                   className="ml-2 block text-sm text-[#2e261d]"
//                 >
//                   Remember me
//                 </label>
//               </div>

//               <div className="text-sm">
//                 <Link
//                   to="/forgot-password"
//                   className="font-medium text-[#1e498c] hover:text-[#8cb4d4]"
//                 >
//                   Forgot your password?
//                 </Link>
//               </div>
//             </div>

//             <div>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] disabled:opacity-50"
//               >
//                 {loading ? "Signing in..." : "Sign in"}
//               </button>
//             </div>
//           </form>
//           <div className="mt-6">
//             <div className="relative">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-[#8cb4d4]/20" />
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="px-2 bg-white font-semibold text-[#2e261d]">
//                   Or continue with:
//                 </span>
//               </div>
//             </div>
//             <GoogleLoginCompo />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Typography,
  Divider,
  message,
} from "antd";
import { AuthContext } from "../../../context/AuthContext";
import apiRequest from "../../../lib/apiRequest";
import GoogleLoginCompo from "./GoogleLogin";
import Logo from "../../../assets/images/AksumBase_logo.png";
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
        return navigate(`/2f-verify?email=${email}`);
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
