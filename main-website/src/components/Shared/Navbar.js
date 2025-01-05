import { useState, useEffect } from "react";
import { FaSearch, FaSignInAlt, FaTimes } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/router";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Navbar = () => {
  const router = useRouter();
  const [showSearch, setShowSearch] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      const savedUserName = localStorage.getItem("userName");
      if (token && savedUserName) {
        setIsLoggedIn(true);
        setUserName(savedUserName);
      }

      const handleClickOutside = (e) => {
        if (!e.target.closest(".categories-dropdown")) {
          setShowCategories(false);
        }
        if (!e.target.closest(".mobile-menu")) {
          setShowMobileMenu(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, []);

  // Fetch categories and images
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}getCategories`
        );
        const fetchedCategories = response.data.categories;

        const formattedCategories = fetchedCategories.map((category) => ({
          id: category.id,
          name: category.name,
          link: `/blogs/${category.slug}`,
          imgSrc: category.img,
        }));

        setCategories(formattedCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch suggestions based on search query
  const fetchSuggestions = async (query) => {
    if (query) {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}searchBlogs`,
          {
            params: { query },
          }
        );
        setSuggestions(response.data);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      }
    } else {
      setSuggestions([]);
    }
  };

  // Handle input change and fetch suggestions
  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    fetchSuggestions(query);
  };

  // Handle category click to navigate to blogs/[slug].js
  const handleCategoryClick = (slug) => {
    setShowCategories(false); // Close the categories dropdown
    router.push(`/blogs/${slug}`, undefined, { shallow: false });
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  const logOut = () => {
    // Remove token and userName from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    // Redirect to login page
    router.push("/login");
  };

  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white text-white shadow-md fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-4 text-[#323232] text-2xl md:text-3xl font-bold">
          <Link href="/" className="hover:text-black transition duration-300">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#323232] transition duration-300 mb-4 text-center hover:scale-105">
              ITSizzle
            </h1>
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden flex justify-end">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="text-[#323232] hover:text-black"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex justify-center items-center flex-1">
          <ul className="flex space-x-6 lg:space-x-8 text-lg font-serif text-[#323232]">
            <li className="relative group">
              <Link
                href="/"
                className="transition duration-300 group-hover:text-blue-500"
              >
                Home
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <div
                className="relative cursor-pointer transition duration-300 group-hover:text-blue-500"
                onClick={() => setShowCategories(!showCategories)}
              >
                Categories
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                {showCategories && (
                  <div className="absolute top-[62px] left-[-560px] w-[1310px] h-[350px] bg-white shadow-lg p-6 z-20 rounded-lg">
                    <div className="flex flex-wrap justify-start gap-4 mb-4">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() =>
                            handleCategoryClick(category.link.split("/").pop())
                          }
                          className="text-lg font-semibold text-[#323232] cursor-pointer hover:text-blue-500"
                        >
                          {category.name}
                        </button>
                      ))}
                    </div>
                    <Slider {...sliderSettings}>
                      {categories.map((category) => (
                        <div key={category.id} className="p-2">
                          <Link href={category.link}>
                            <img
                              src={category.imgSrc}
                              alt={category.name}
                              className="w-full h-36 sm:h-48 object-cover rounded-md mb-2"
                            />
                            <span className="text-center">{category.name}</span>
                          </Link>
                        </div>
                      ))}
                    </Slider>
                  </div>
                )}
              </div>
            </li>
            <li className="relative group">
              <Link
                href="/blogs"
                className="transition duration-300 group-hover:text-blue-500"
              >
                Blogs
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <Link
                href="/aboutus"
                className="transition duration-300 group-hover:text-blue-500"
              >
                About Us
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <Link
                href="/contactus"
                className="transition duration-300 group-hover:text-blue-500"
              >
                Contact Us
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>
        </div>

        {/* Icons */}
        <div className="hidden md:flex justify-end space-x-4 md:space-x-6 lg:space-x-8">
          <button
            onClick={() => setShowSearch(!showSearch)}
            aria-label="Toggle Search"
            className="text-[#323232] hover:text-blue-500 transition duration-300"
          >
            {showSearch ? <FaTimes size={20} /> : <FaSearch size={20} />}
          </button>
          {showSearch && (
            <div className="absolute top-20 right-6 w-[90%] sm:w-[400px] z-50 flex items-center">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white border border-[#323232] rounded-full shadow-md focus:outline-none focus:ring focus:border-[#DDD0C8] text-sm font-serif"
                aria-label="Search input"
                autoFocus
              />
              <button
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery("");
                  setSuggestions([]);
                }}
                className="ml-2 text-[#323232] hover:text-blue-500"
                aria-label="Close Search"
              >
                <FaTimes size={20} />
              </button>
              {/* Display Suggestions */}
              {suggestions.length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                  {suggestions.map((suggestion) => (
                    <div
                      key={suggestion.slug}
                      onClick={() => router.push(`/blogs/${suggestion.slug}`)}
                      className="p-2 hover:bg-gray-100 cursor-pointer text-black"
                    >
                      {suggestion.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {userName ? (
            <div className="relative inline-block text-left">
              <button
                onClick={toggleOpen}
                className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-slate-600 rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Welcome, {userName}
                <svg
                  className="w-5 h-5 ml-2 -mr-1"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isOpen && (
                <div className="absolute right-0 z-50 mt-2 w-56 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1">
                    <a
                      onClick={logOut}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer text-center"
                    >
                      Sign Out
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              aria-label="Login"
              className="text-[#323232] hover:text-blue-500 transition duration-300 transform hover:scale-110"
            >
              <FaSignInAlt size={20} />
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-white shadow-lg text-[#323232] p-6 mobile-menu absolute right-4 mt-0">
          <ul className="flex flex-col items-center space-y-4 text-lg font-serif">
            <li>
              <Link href="/" className="transition duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="transition duration-300">
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/aboutus" className="transition duration-300">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contactus" className="transition duration-300">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/login" className="flex items-center space-x-1">
                <span>Login</span> <FaSignInAlt />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
