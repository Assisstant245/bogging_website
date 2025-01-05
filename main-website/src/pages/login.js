import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const notifySuccess = () => toast.success("Login successful!");
  const notifyError = (message) => toast.error(message || "Login failed.");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}login`,
        { email, password }
      );

      // Save token and user's name
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userName", response.data.user.name); // Assuming the API response includes the user's name
      notifySuccess();
      router.push("/"); // Redirect to homepage or dashboard
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Invalid email or password";
      setError(errorMessage);
      notifyError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative pt-16">
      <ToastContainer position="top-right" autoClose={3000} />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#000000"
          d="M0,128L30,138.7C60,149,120,171,180,186.7C240,203,300,213,360,197.3C420,181,480,139,540,128C600,117,660,139,720,144C780,149,840,139,900,138.7C960,138,1020,149,1080,144C1140,139,1200,117,1260,117.3C1320,117,1380,139,1410,150.7L1440,162L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320H0Z"
        ></path>
      </svg>
      <div className="relative w-full max-w-md mx-4 bg-gray-800 text-white p-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 text-center">
          Login
        </h2>
        {error && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg animate-fadeIn">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-blue-300 text-sm font-medium"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-500 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 transform hover:shadow-lg"
              required
            />
          </div>
          <div className="mb-6 relative">
            <label
              htmlFor="password"
              className="block text-blue-300 text-sm font-medium"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-500 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 transform hover:shadow-lg"
              required
            />
            <span
              className="absolute top-8 right-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={24} />
              ) : (
                <AiOutlineEye size={24} />
              )}
            </span>
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg transition-all duration-300 ease-in-out ${
              loading
                ? "bg-gray-600"
                : "bg-blue-500 hover:bg-blue-600 transform hover:scale-105"
            } text-white`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-blue-300">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
