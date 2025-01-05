import React from 'react';
import { FaCommentAlt, FaBookOpen } from 'react-icons/fa';
import Layout from '@/components/Shared/Layout';
import Image from 'next/image';
import Link from 'next/link';
import  { useState, useEffect } from 'react';

const data = [
    {
        name: 'Sumaira',
        title1: 'Introduction to Artificial Intelligence',
        description1: 'Explore the basics of Artificial Intelligence and how it’s revolutionizing industries like healthcare, finance, and technology with automation and smart systems.',
        image1: '/images/sumaira-profile.jpg', // Updated to profile photo
        link1: '/ai_introduction',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'A Beginner’s Guide to Artificial Intelligence',
        description1: 'A comprehensive guide for beginners to understand the principles of AI, including machine learning, neural networks, and AI applications in various sectors.',
        image1: '/images/sumaira-profile.jpg', // Updated to profile photo
        link1: '/ai_guide',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'How AI is Shaping Web Application Development',
        description1: 'Discover how AI is transforming web development, from AI-powered tools to enhancing user experiences with intelligent features.',
        image1: '/images/sumaira-profile.jpg', // Updated to profile photo
        link1: '/ai_web_app_guide',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'AI and Cybersecurity: Best Practices for Safeguarding Data',
        description1: 'Learn about the intersection of AI and cybersecurity, including how AI is used to detect and prevent cyber threats more effectively.',
        image1: '/images/sumaira-profile.jpg', // Updated to profile photo
        link1: '/ai_cybersecurity_tips',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'Top AI Programming Languages to Learn in 2024',
        description1: 'An overview of the best programming languages for AI development in 2024, including Python, R, and TensorFlow, and how they are used in AI projects.',
        image1: '/images/sumaira-profile.jpg', // Updated to profile photo
        link1: '/top_ai_programming_languages_2024',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'Exploring Machine Learning: A Guide for Beginners',
        description1: 'An introduction to machine learning, one of the core components of AI, and how it helps computers learn from data to make intelligent decisions.',
        image1: '/images/sumaira-profile.jpg', // Updated to profile photo
        link1: '/machine_learning_beginners',
        reading_time: 'Read in 20 min'
    }
];

const Artificial_Intelligence = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null; // Optionally return a loading state here
    }
    return (
        <Layout>
        <div className="container mx-auto p-4 md:p-8 lg:p-12">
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
        </div>
      </Layout>
    
    );
}

export default Artificial_Intelligence;
