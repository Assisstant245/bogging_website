import { useEffect, useRef, useState } from "react";
import {
  FaEnvelope,
  FaPaperPlane,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [agree, setAgree] = useState(false);
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  const notifySuccess = () => toast.success("Subscribed successfully!");
  const notifyError = () => toast.error("Failed to subscribe. Try again!");

  const handleSubscribe = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}subscribe`,
        { email }
      );
      notifySuccess();
      setEmail(""); // Clear the input field
    } catch (error) {
      console.error("Error:", error);
      notifyError();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (footerRef.current) {
        const footerTop = footerRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        setIsVisible(footerTop <= windowHeight);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [cards, setCards] = useState([]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}getCategories`
        );
        const categories = response.data.categories;
        const formattedCards = categories.map((category) => ({
          id: category.id,
          title: category.name.toUpperCase(),
          subtitle: category.description,
          imageUrl: category.img, // Use the full URL
          link: `/blogs/${category.slug}`,
        }));
        setCards(formattedCards);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <footer ref={footerRef} className="bg-white text-[#323232] py-10">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="container mx-auto px-4">
        {/* Grid layout for footer */}
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: ITSizzle and Newsletter */}
          <div className="lg:col-span-1 transition-transform duration-500 lg:mt-8 transform hover:scale-105">
            <h2 className="text-3xl font-bold mb-2 text-black">ITSizzle</h2>
            <p className="text-black mb-4">
              Stay updated with the latest IT news and trends.
            </p>
            <div className="py-5">
              <h3 className="text-xl font-semibold mb-0 text-black">
                Newsletter
              </h3>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-4 ">
                <div className="relative mb-4 group flex-grow">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent sm:w-full border-b-2 border-[#323232] w-full py-2 text-black focus:outline-none focus:ring-0 transition-all duration-300"
                    required
                  />
                  <span className="absolute right-0 top-1/2 transform -translate-y-1/2 text-black">
                    <FaEnvelope />
                  </span>
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-600 hover:text-[#DDD0C8] transition-colors duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? "LOADING..." : "Subscribe"}{" "}
                  <FaPaperPlane className="ml-2" />
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="transition-transform lg:mt-8 duration-500 transform hover:scale-105 lg:col-span-1">
            <h3 className="text-xl font-semibold sm:text-center mb-4 text-center md:text-center text-black">
              Categories
            </h3>
            <ul className="space-y-2 text-black text-center">
              {cards.map((category) => (
                <li key={category.id}>
                  <a
                    href={category.link}
                    className="hover:text-black transition-colors duration-300"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Pages */}
          <div className="transition-transform sm:mt-8 mt-8 sm:text-center md:mt-8 duration-500 transform  hover:scale-105 lg:col-span-1">
            <h3 className="text-xl md:text-center text-center mb-4 font-semibold sm:mb-4 text-black">
              Pages
            </h3>
            <ul className="space-y-2 text-black text-center">
              {[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blogs" },
                { name: "About Us", href: "/aboutus" },
                { name: "Contact Us", href: "/contactus" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-black transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div className="transition-transform mt-8 md:mt-8 sm:mt-8 duration-500 transform hover:scale-105 lg:col-span-1 text-center">
            <h3 className="text-2xl font-serif mb-4 text-black">Follow Us</h3>
            <p className="text-black mb-6">
              Stay connected with us on social media!
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <a
                href="https://www.facebook.com/share/dx2A9Q4zXZXR6cQz/"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
              >
                <FaFacebook size={28} />
              </a>
              <a
                href="https://x.com/itsizzlei00"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
              >
                <FaTwitter size={28} />
              </a>
              <a
                href="https://www.linkedin.com/in/itsizzle-insight-bba933344/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
              >
                <FaLinkedin size={28} />
              </a>
              <a
                href="https://www.instagram.com/itsizzle_insights/profilecard/?igsh=Y2lidzBoeW1ocWhr"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
              >
                <FaInstagram size={28} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-3 text-center text-black">
          <p>© 2024 ITSizzle. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
