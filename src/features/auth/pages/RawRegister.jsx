import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { apiRequest } from '../../../lib/apiRequest';
import Swal from 'sweetalert2';
import { AuthContext } from '../../../context/AuthContext';
import Logo from '../../../assets/images/AksumBase_logo.png';

const RawRegister = () => {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        const fromData = new FormData(e.target);
        const username = fromData.get('username');
        const email = fromData.get('email');
        const password = fromData.get('password');
        try {
            await apiRequest.post('/auth/register', {
                username,
                email,
                password,
            });
            register(email, password);
            Swal.fire({
                icon: 'success',
                title: 'Registration Successful!',
                text: 'You can now log in.',
                timer: 2000,
                showConfirmButton: false,
            });
            navigate('/login');
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Registration Failed',
                text: error?.response?.data?.message || error.message,
            });
            setError(error?.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link to="/" className="text-2xl font-bold flex justify-center text-[#1e498c]">
                    <img src={Logo} alt="AKSUMBASE" className="w-72" />
                </Link>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2e261d]">
                    Create your account
                </h2>
                <p className="mt-2 text-center text-sm text-[#2e261d]/80">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-[#1e498c] hover:text-[#8cb4d4]">
                        Sign in
                    </Link>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-[#2e261d]">
                                Username
                            </label>
                            <div className="mt-1">
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-[#2e261d]">
                                Email Address
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-[#2e261d]">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    minLength={8}
                                    className="appearance-none block w-full px-3 py-2 border border-[#8cb4d4]/20 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#1e498c] focus:border-[#1e498c]"
                                />
                            </div>
                        </div>
                        {error && <p className="text-[#E91D24] text-sm">{error}</p>}

                        <div>
                            <button
                                disabled={loading}
                                type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1e498c] hover:bg-[#1e498c]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e498c] disabled:opacity-50"
                            >
                                {loading ? "Creating account..." : "Create account"}
                            </button>
                        </div>
                    </form>
                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[#8cb4d4]/20" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white font-semibold text-[#2e261d]">Or continue with:</span>
                            </div>
                        </div>
                        <GoogleLoginCompo />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RawRegister; 