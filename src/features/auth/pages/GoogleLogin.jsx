import { Button } from "antd";

function GoogleLoginCompo() {
  const handleGoogleLogin = () => {
    window.location.href = `https://aksumbase-server.vercel.app/api/auth/google`;
  };

  return (
    <div className="mt-3 flex justify-center items-center">
      <Button
        onClick={handleGoogleLogin}
        className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-md shadow hover:shadow-md transition duration-300"
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          className="w-5 h-5"
        />
        <span className="text-sm font-medium text-gray-700">
          Sign in with Google
        </span>
      </Button>
    </div>
  );
}

export default GoogleLoginCompo;
