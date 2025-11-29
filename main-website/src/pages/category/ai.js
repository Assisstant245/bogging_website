// pages/artificial_intelligence.js
import React, { useState, useEffect } from 'react';
import { FaCommentAlt, FaBookOpen } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

// Sample Data
const data = [
  {
    name: 'Sumaira',
    title1: 'Introduction to Artificial Intelligence',
    description1:
      'Explore the basics of Artificial Intelligence and how it’s revolutionizing industries like healthcare, finance, and technology with automation and smart systems.',
    image1: '/images/sumaira-profile.jpg', // Replace with actual image path
    link1: '/ai_introduction',
    reading_time: 'Read in 20 min',
  },
  {
    name: 'Sumaira',
    title1: 'A Beginner’s Guide to Artificial Intelligence',
    description1:
      'A comprehensive guide for beginners to understand the principles of AI, including machine learning, neural networks, and AI applications in various sectors.',
    image1: '/images/sumaira-profile.jpg', // Replace with actual image path
    link1: '/ai_guide',
    reading_time: 'Read in 20 min',
  },
];

// Layout Component
const Layout = ({ children }) => {
  return (
    <div>
      <header className="bg-blue-500 text-white py-4">
        <h1 className="text-center text-xl font-bold">My Blog</h1>
      </header>
      <main className="container mx-auto p-4">{children}</main>
      <footer className="bg-gray-200 text-center py-4">
        <p>© 2025 My Blog. All rights reserved.</p>
      </footer>
    </div>
  );
};

// Loader Component
const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
    </div>
  );
};

// Artificial Intelligence Page
const Artificial_Intelligence = () => {
  const [isMounted, setIsMounted] = useState(false);

  // Simulate a loading state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set mounted state
    setIsMounted(true);

    // Simulate a data fetch delay
    const timer = setTimeout(() => setLoading(false), 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isMounted || loading) {
    return <Loader />;
  }

  return (
    <Layout>
      <div className="flex flex-col mt-12 md:mt-20">
        {/* Loop through the data */}
        {data.map((prod, index) => (
          <div
            key={index}
            className="w-full mb-6 flex flex-col lg:flex-row justify-between bg-white p-6 rounded-lg shadow-lg transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Profile Picture Section */}
            <div className="flex-shrink-0 mb-4 lg:mb-0 lg:mr-6">
              <Link href={prod.link1}>
                <Image
                  className="w-[80px] h-[80px] rounded-full object-cover hover:scale-110 transition-transform duration-500"
                  src={prod.image1}
                  alt={prod.title1}
                  width={80}
                  height={80}
                  priority
                />
              </Link>
            </div>

            {/* Blog Content Section */}
            <div className="flex-grow mb-4 lg:mb-0">
              <Link
                className="mb-2 text-xl md:text-2xl font-bold tracking-tight text-blue-400 dark:text-white"
                href={prod.link1}
              >
                {prod.name}
              </Link>
              <Link href={prod.link1}>
                <h1 className="mb-2 text-lg md:text-xl lg:text-2xl font-bold tracking-tight text-black dark:text-white">
                  {prod.title1}
                </h1>
              </Link>
              <p className="mb-3 font-normal text-sm md:text-base text-black dark:text-gray-400">
                {prod.description1}
              </p>
              <Link
                className="text-blue-400 font-bold text-sm md:text-lg"
                href={prod.link1}
              >
                Read More...
              </Link>
            </div>

            {/* Reading Time and Comments Section */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-4 lg:mt-0 space-y-2 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-2">
                <FaBookOpen className="text-black dark:text-gray-300" />
                <span className="font-medium text-sm md:text-lg text-black dark:text-gray-300">
                  {prod.reading_time}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCommentAlt className="text-black dark:text-gray-300" />
                <span className="font-medium text-sm md:text-lg text-black dark:text-gray-300">
                  0 comments
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-8">
        <Link
          href="/load_more"
          className="bg-black text-white font-semibold py-3 px-6 rounded-lg hover:scale-105 transition-colors duration-300 text-base md:text-lg lg:text-xl"
        >
          Load More
        </Link>
      </div>
    </Layout>
  );
};

export default Artificial_Intelligence;
