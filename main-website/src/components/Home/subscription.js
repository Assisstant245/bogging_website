import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const notifySuccess = () => toast.success("Subscribed successfully!");
  const notifyError = () => toast.error("Failed to subscribe. Try again!");

  useEffect(() => {
    if (message === "success") {
      notifySuccess();
      setEmail(""); // Clear the input field
    } else if (message === "error") {
      notifyError();
    }
  }, [message]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}subscribe`, {
        email,
      });
      setMessage("success");
    } catch (error) {
      console.error("Error:", error);
      setMessage("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-blue-50 p-6 sm:p-8 rounded-lg shadow-lg flex flex-col lg:flex-row items-start lg:items-center">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="flex-1 mb-4 lg:mb-0 lg:mr-4">
        <h3 className="text-gray-600 mb-1 text-lg sm:text-base">
          Stay Informed with ITSizzle
        </h3>
        <h1 className="text-gray-800 text-xl sm:text-2xl font-bold mb-2">
          Be the First to Discover the Latest Trends
        </h1>
        <p className="text-gray-600 mb-3 text-sm sm:text-base">
          Get exclusive updates on special offers, new technology insights, and
          upcoming events.
        </p>
      </div>
      <div className="w-full lg:w-auto">
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row items-stretch w-full sm:w-auto"
        >
          <input
            type="email"
            placeholder="Enter email here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 sm:p-3 border border-gray-400 rounded-t-md sm:rounded-l-md sm:rounded-t-none focus:outline-none focus:ring-2 focus:ring-blue-600 bg-transparent text-gray-800 placeholder-gray-400 flex-1 w-full sm:w-auto"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 sm:py-3 rounded-b-md sm:rounded-r-md sm:rounded-b-none hover:bg-blue-700 transition duration-200 w-full sm:w-auto"
            disabled={isLoading}
          >
            {isLoading ? "LOADING..." : "Subscribe"}
          </button>
        </form>
        <p className="text-gray-500 text-xs mt-2 text-center lg:text-left">
          Join the ITFlare Community
        </p>
      </div>
    </div>
  );
}
