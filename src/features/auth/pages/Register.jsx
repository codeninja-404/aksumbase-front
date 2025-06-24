// // import { Link, useNavigate } from "react-router-dom";
// // import { useState } from "react";
// // import { apiRequest } from "../../../lib/apiRequest";
// // import Swal from "sweetalert2";
// // import Logo from "../../../assets/images/AksumBase_logo.png";
// // import GoogleLoginCompo from "./GoogleLogin";
// // import { tokenSet } from "../../../lib/auth";

// // const Register = () => {
// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [activeTab, setActiveTab] = useState("user");
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     const formData = new FormData(e.target);
// //     const username = formData.get("username");
// //     const email = formData.get("email");
// //     const password = formData.get("password");
// //     const role = activeTab;

// //     const phone = formData.get("phone") || "";

// //     const payload = {
// //       username,
// //       email,
// //       password,
// //       role,
// //     };

// //     if (role !== "user") {
// //       payload.phone = phone;
// //     }

// //     try {
// //       const endpoint = `authentication/${role}-register`;
// //       const response = await apiRequest.post(endpoint, payload);

// //       if (response.data.token) {
// //         tokenSet(response.data.token);
// //         if (role === "user") {
// //           Swal.fire({
// //             icon: "success",
// //             title: "Registration Successful!",
// //             text: "You can now log in.",
// //             timer: 2000,
// //             showConfirmButton: false,
// //           });

// //           navigate("/");
// //           location.reload();
// //         } else {
// //           Swal.fire({
// //             icon: "info",
// //             title: "Request Submitted!",
// //             text: `Your request to become a ${role} has been sent. Please wait for admin approval.`,
// //           });
// //           navigate("/");
// //           location.reload();
// //         }
// //       }
// //     } catch (error) {
// //       Swal.fire({
// //         icon: "error",
// //         title: "Registration Failed",
// //         text: error?.response?.data?.message || error.message,
// //       });
// //       setError(error?.response?.data?.message || error.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
// //       <div className="sm:mx-auto sm:w-full sm:max-w-md">
// //         <Link
// //           to="/"
// //           className="text-2xl font-bold flex justify-center text-[#1e498c]"
// //         >
// //           <img src={Logo} alt="AKSUMBASE" className="w-72" />
// //         </Link>
// //         <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2e261d]">
// //           Create your account
// //         </h2>
// //         <p className="mt-2 text-center text-sm text-[#2e261d]/80">
// //           Already have an account?{" "}
// //           <Link
// //             to="/login"
// //             className="font-medium text-[#1e498c] hover:text-[#8cb4d4]"
// //           >
// //             Sign in
// //           </Link>
// //         </p>
// //       </div>

// //       {/* Tab Buttons */}
// //       <div className="mt-6 flex justify-center gap-4">
// //         <button
// //           onClick={() => setActiveTab("user")}
// //           className={`px-4 py-2 rounded-md font-medium ${
// //             activeTab === "user"
// //               ? "bg-[#1e498c] text-white"
// //               : "bg-gray-200 text-gray-700"
// //           }`}
// //         >
// //           User
// //         </button>
// //         <button
// //           onClick={() => setActiveTab("seller")}
// //           className={`px-4 py-2 rounded-md font-medium ${
// //             activeTab === "seller"
// //               ? "bg-[#1e498c] text-white"
// //               : "bg-gray-200 text-gray-700"
// //           }`}
// //         >
// //           Seller
// //         </button>
// //         <button
// //           onClick={() => setActiveTab("admin")}
// //           className={`px-4 py-2 rounded-md font-medium ${
// //             activeTab === "admin"
// //               ? "bg-[#1e498c] text-white"
// //               : "bg-gray-200 text-gray-700"
// //           }`}
// //         >
// //           Admin
// //         </button>
// //       </div>

// //       <div className="mt-4 text-center">
// //         {activeTab === "user" ? (
// //           <>
// //             <h3 className="text-xl font-semibold text-[#2e261d]">
// //               Create your account
// //             </h3>
// //             <p className="text-sm text-gray-600 mt-1">
// //               Sign up to get started as a regular user.
// //             </p>
// //           </>
// //         ) : (
// //           <>
// //             <h3 className="text-xl font-semibold text-[#2e261d]">
// //               Request to become a{" "}
// //               {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
// //             </h3>
// //             <p className="text-sm text-gray-600 mt-1">
// //               Submit your details to request access as a {activeTab}. An admin
// //               will review your request.
// //             </p>
// //           </>
// //         )}
// //       </div>

// //       <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
// //         <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
// //           <form className="space-y-6" onSubmit={handleSubmit}>
// //             <div>
// //               <label
// //                 htmlFor="username"
// //                 className="block text-sm font-medium text-[#2e261d]"
// //               >
// //                 Username
// //               </label>
// //               <div className="mt-1">
// //                 <input
// //                   id="username"
// //                   name="username"
// //                   type="text"
// //                   required
// //                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
// //                 />
// //               </div>
// //             </div>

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
// //                   minLength={8}
// //                   required
// //                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
// //                 />
// //               </div>
// //             </div>

// //             {activeTab !== "user" && (
// //               <>
// //                 <div>
// //                   <label
// //                     htmlFor="phone"
// //                     className="block text-sm font-medium text-[#2e261d]"
// //                   >
// //                     Phone
// //                   </label>
// //                   <div className="mt-1">
// //                     <input
// //                       id="phone"
// //                       name="phone"
// //                       type="tel"
// //                       required
// //                       className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
// //                     />
// //                   </div>
// //                 </div>
// //               </>
// //             )}

// //             {error && <p className="text-[#E91D24] text-sm">{error}</p>}

// //             <div>
// //               <button
// //                 disabled={loading}
// //                 type="submit"
// //                 className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] disabled:opacity-50"
// //               >
// //                 {loading
// //                   ? "Submitting..."
// //                   : activeTab === "user"
// //                   ? "Create Account"
// //                   : `Request Access as ${
// //                       activeTab.charAt(0).toUpperCase() + activeTab.slice(1)
// //                     }`}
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

// // export default Register;
// import { Link, useNavigate } from "react-router-dom";
// import { useState, useContext } from "react";
// import { AuthContext } from "../../../context/AuthContext";
// import Swal from "sweetalert2";
// import Logo from "../../../assets/images/AksumBase_logo.png";
// import GoogleLoginCompo from "./GoogleLogin";

// const Register = () => {
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const activeTab = "user";
//   const { register } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     const formData = new FormData(e.target);
//     const username = formData.get("username");
//     const email = formData.get("email");
//     const password = formData.get("password");
//     const role = activeTab;
//     const phone = formData.get("phone") || "";

//     try {
//       const response = await register(email, password, username, role, phone);

//       if (response.success) {
//         Swal.fire({
//           icon: "success",
//           title:
//             role === "user" ? "Registration Successful!" : "Request Submitted!",
//           text:
//             role === "user"
//               ? "You can now log in."
//               : `Your request to become a ${role} has been sent. Please wait for admin approval.`,
//           timer: 2000,
//           showConfirmButton: false,
//         });

//         navigate("/");
//       }
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Registration Failed",
//         text: error?.response?.data?.message || error.message,
//       });
//       setError(error?.response?.data?.message || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
//       <div className="sm:mx-auto sm:w-full sm:max-w-md">
//         <Link
//           to="/"
//           className="text-2xl font-bold flex justify-center text-[#1e498c]"
//         >
//           <img src={Logo} alt="AKSUMBASE" className="w-72" />
//         </Link>
//         <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2e261d]">
//           Create your account
//         </h2>
//         <p className="mt-2 text-center text-sm text-[#2e261d]/80">
//           Already have an account?{" "}
//           <Link
//             to="/login"
//             className="font-medium text-[#1e498c] hover:text-[#8cb4d4]"
//           >
//             Sign in
//           </Link>
//         </p>
//       </div>

//       <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
//         <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
//           <form className="space-y-6" onSubmit={handleSubmit}>
//             <div>
//               <label
//                 htmlFor="username"
//                 className="block text-sm font-medium text-[#2e261d]"
//               >
//                 Username
//               </label>
//               <div className="mt-1">
//                 <input
//                   id="username"
//                   name="username"
//                   type="text"
//                   required
//                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
//                 />
//               </div>
//             </div>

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
//                   minLength={8}
//                   required
//                   className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
//                 />
//               </div>
//             </div>

//             {activeTab !== "user" && (
//               <div>
//                 <label
//                   htmlFor="phone"
//                   className="block text-sm font-medium text-[#2e261d]"
//                 >
//                   Phone
//                 </label>
//                 <div className="mt-1">
//                   <input
//                     id="phone"
//                     name="phone"
//                     type="tel"
//                     required
//                     className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
//                   />
//                 </div>
//               </div>
//             )}

//             {error && <p className="text-[#E91D24] text-sm">{error}</p>}

//             <div>
//               <button
//                 disabled={loading}
//                 type="submit"
//                 className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] disabled:opacity-50"
//               >
//                 {loading
//                   ? "Submitting..."
//                   : activeTab === "user"
//                   ? "Create Account"
//                   : `Request Access as ${
//                       activeTab?.charAt(0)?.toUpperCase() + activeTab.slice(1)
//                     }`}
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

// export default Register;
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
import GoogleLoginCompo from "./GoogleLogin";
import Logo from "../../../assets/images/AksumBase_logo.png";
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
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error.message;
      message.error(`Registration Failed: ${errorMessage}`, 2);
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
