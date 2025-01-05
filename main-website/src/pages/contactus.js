import { useEffect, useState } from "react";
import Layout from "@/components/Shared/Layout";
import {
  AiOutlineMessage,
  AiOutlinePhone,
  AiOutlineMail,
} from "react-icons/ai";
import Link from "next/link";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ContactPage() {
  const [opacity, setOpacity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false); // Track client-side rendering

  useEffect(() => {
    // Mark the component as client-side rendered
    setIsClient(true);
  }, []);

  const notifySuccess = () => toast.success("Message sent successfully!");
  const notifyError = () => toast.error("Failed to send message. Try again!");

  const getUserIP = async () => {
    const response = await axios.get("https://api64.ipify.org?format=json");
    return response.data.ip;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const ip_address = await getUserIP();
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}contacts`, {
        name,
        email,
        message,
        ip_address,
        latitude: null,
        longitude: null,
      });

      notifySuccess();
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      notifyError();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const newOpacity = Math.max(1 - scrollTop / 490, 0);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Layout>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="relative min-h-screen bg-white-100 mt-28">
        {/* Header Section */}
        <div
          className={`relative h-[70vh] flex items-center justify-center transition-opacity duration-700`}
          style={{ opacity: opacity }}
        >
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-white opacity-80"></div>

          {/* SVG Pattern Background */}
          <div className="absolute inset-0">
            <svg
              viewBox="0 0 200 200"
              className="h-full w-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                {/* Organic Shapes Pattern */}
                <pattern
                  id="organic-shapes"
                  patternUnits="userSpaceOnUse"
                  width="200"
                  height="200"
                >
                  <path
                    d="M100,0 C150,50 150,150 100,200 C50,150 50,50 100,0 Z"
                    fill="rgba(255, 255, 255, 0.1)"
                  />
                  <path
                    d="M200,100 C150,150 50,150 0,100 C50,50 150,50 200,100 Z"
                    fill="rgba(255, 255, 255, 0.2)"
                  />
                </pattern>

                {/* Triangular Mosaic Pattern */}
                <pattern
                  id="triangular-mosaic"
                  patternUnits="userSpaceOnUse"
                  width="100"
                  height="100"
                >
                  <polygon
                    points="50,0 100,100 0,100"
                    fill="rgba(0, 128, 128, 0.1)"
                  />
                  <polygon
                    points="0,0 100,0 50,100"
                    fill="rgba(0, 128, 128, 0.2)"
                  />
                </pattern>

                {/* Spiral Waves Pattern */}
                <pattern
                  id="spiral-waves"
                  patternUnits="userSpaceOnUse"
                  width="300"
                  height="300"
                >
                  <path
                    d="M150,0 C230,100 70,100 150,200 C230,300 70,300 150,400"
                    stroke="rgba(255, 255, 255, 0.15)"
                    strokeWidth="2"
                    fill="none"
                  />
                </pattern>

                {/* Dot Matrix Pattern */}
                <pattern
                  id="dot-matrix"
                  patternUnits="userSpaceOnUse"
                  width="20"
                  height="20"
                >
                  <circle
                    cx="10"
                    cy="10"
                    r="3"
                    fill="rgba(255, 255, 255, 0.2)"
                  />
                </pattern>
              </defs>

              {/* Use patterns for background */}
              <rect width="200" height="200" fill="url(#organic-shapes)" />
              <rect width="200" height="200" fill="url(#triangular-mosaic)" />
              <rect width="200" height="200" fill="url(#spiral-waves)" />
              <rect width="200" height="200" fill="url(#dot-matrix)" />
            </svg>
          </div>

          <div className="text-center z-10 text-white">
            <h1 className="text-6xl text-[#323232] font-extrabold tracking-wider animate-fade-in">
              Contact Us
            </h1>
            <p className="text-2xl text-[#323232] mt-4 animate-fade-in">
              Let’s Get in Touch
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-start space-y-10 px-8 md:px-20 mb-10 mt-10">
          {/* Send a Message Form Section */}
          <div className="w-full bg-white shadow-lg rounded-lg p-8 mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-6">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-lg font-semibold mb-3">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 rounded-lg border shadow-md"
                  placeholder="Enter your name"
                />
              </div>
              <div className="mb-6">
                <label className="block text-lg font-semibold mb-3">
                  Your Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-lg border shadow-md"
                  placeholder="Enter your email"
                />
              </div>
              <div className="mb-6">
                <label className="block text-lg font-semibold mb-3">
                  Your Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows="5"
                  className="w-full px-5 py-4 rounded-lg border shadow-md"
                  placeholder="Write your message"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="py-4 px-8 bg-black text-white rounded-lg"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
          {isClient && (
            <div className="relative w-full flex flex-col items-center justify-center py-12">
              {/* Flower Pattern Background */}
              <div className="absolute inset-0">
                <svg
                  viewBox="0 0 200 200"
                  className="h-full w-full"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    {/* Flower Shape Definition */}
                    <path
                      id="flower"
                      d="M10,30 C10,10 30,10 30,30 C30,50 10,50 10,30 Z"
                      fill="bg-black"
                    />
                  </defs>

                  {/* Repeating Flower Patterns */}
                  <use xlinkHref="#flower" x="20" y="10" />
                  <use xlinkHref="#flower" x="70" y="30" />
                  <use xlinkHref="#flower" x="30" y="80" />
                  <use xlinkHref="#flower" x="100" y="50" />
                  <use xlinkHref="#flower" x="150" y="20" />
                  <use xlinkHref="#flower" x="80" y="120" />
                  <use xlinkHref="#flower" x="120" y="140" />
                  <use xlinkHref="#flower" x="10" y="150" />
                  <use xlinkHref="#flower" x="60" y="160" />
                  <use xlinkHref="#flower" x="140" y="100" />
                </svg>
              </div>

              {/* Content Section */}
              <div className="relative z-10 w-full max-w-6xl px-4 sm:px-8">
                <h2 className="text-4xl font-bold text-center text-black mb-12">Contact Us</h2>

                {/* Flex container for Email, Call, and Chat */}
                <div className="flex flex-col sm:flex-row justify-around items-center space-y-8 sm:space-y-0 sm:space-x-8 bg-white shadow-lg rounded-lg p-6 sm:p-12">
                  {/* Email Section */}
                  <div className="text-center">
                    <AiOutlineMail className="text-4xl text-black hover:text-blue-500 transform transition-transform duration-300 hover:scale-110 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-black">Email</h3>
                    <Link href="mailto:itsizzle1415@gmail.com" className="text-gray-500">
                      itsizzle1415@gmail.com
                    </Link>
                  </div>

                  {/* Call Section */}
                  <div className="text-center">
                    <AiOutlinePhone className="text-4xl text-black hover:text-blue-500 transform transition-transform duration-300 hover:scale-110 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-black">Call Us</h3>
                    <Link href="tel:+923196635466" className="text-gray-500">
                      +92 319 6635466
                    </Link>
                  </div>

                  {/* Chat Section */}
                  <div className="text-center">
                    <AiOutlineMessage className="text-4xl text-black hover:text-blue transform transition-transform duration-300 hover:scale-110 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-black">Chat With Us</h3>
                    <Link href="/chat" className="text-black hover:underline">
                      Start a Chat
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
