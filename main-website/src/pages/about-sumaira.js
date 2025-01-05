import React from 'react';
import { FaCommentAlt, FaBookOpen, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';
import Layout from '@/components/Shared/Layout';
import Link from 'next/link';
import Image from 'next/image';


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
    return (
        <Layout>
            {/* Author Profile Section */}
            <div className="bg-gradient-to-r from-blue-800 via-indigo-700 to-black shadow-xl py-20 px-6 lg:px-24 mt-28 text-white rounded-3xl">
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Profile Section */}
        <div className="flex justify-center md:justify-start">
            <div className="relative group w-64 h-64 rounded-full overflow-hidden border-8 border-blue-500 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl">
                <Image
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                    src="/images/sumaira-profile.jpg"
                    alt="Sumaira Kanwal"
                    width={240}
                    height={240}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full"></div>
            </div>
        </div>

        {/* About Section */}
        <div className="text-center md:text-left space-y-6">
    <h3 className="text-lg font-semibold uppercase tracking-wide text-blue-400 transition-colors duration-300 transform hover:text-blue-300 cursor-pointer font-poppins">
        AI Thought Leader
    </h3>
    <h2 className="text-5xl font-bold leading-tight text-gray-100 transition-all duration-300 transform hover:text-blue-500 cursor-pointer font-poppins">
        Sumaira Kanwal
    </h2>
    <div className="flex justify-center">
        <p className="text-xl text-gray-200 max-w-xl mx-auto md:mx-0 text-justify font-light font-poppins">
            Sumaira Kanwal is a pioneering AI Blogger and Thought Leader, dedicated to exploring groundbreaking advancements in artificial intelligence. Through her blog, she shares insightful analyses on emerging trends, applications, and innovations that are shaping the future of technology.
        </p>
    </div>
</div>

    </div>

    {/* Social Links */}
    <div className="text-center mt-12">
   
    <h4 className="text-blue-400 uppercase tracking-wider text-md mb-4 animate-pulse">Find Sumaira Elsewhere:</h4>

   
    <div className="flex justify-center gap-8">
        <Link
            href="https://www.linkedin.com/in/sumaira-kanwal-b9814826a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-white hover:text-blue-400 transition-transform duration-300 transform hover:scale-125 hover:bg-blue-500 rounded-full p-4 shadow-lg hover:shadow-xl"
        >
            <FaLinkedin />
        </Link>
        <Link
            href="mailto:sumairakanwal970@gmail.com"
            className="text-4xl text-white hover:text-red-400 transition-transform duration-300 transform hover:scale-125 hover:bg-red-500 rounded-full p-4 shadow-lg hover:shadow-xl"
        >
            <FaEnvelope />
        </Link>
        <Link
            href="https://twitter.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-white hover:text-blue-400 transition-transform duration-300 transform hover:scale-125 hover:bg-blue-500 rounded-full p-4 shadow-lg hover:shadow-xl"
        >
            <FaTwitter />
        </Link>
    </div>
</div>


</div>






            {/* Blog List */}
            <div className="container mx-auto px-4 my-12">
                <div className="flex flex-col items-center space-y-8">
                    {data.map((prod) => (
                        <div
                            key={prod.title1}
                            className="w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden p-4 sm:p-6 transform transition-transform duration-300 hover:shadow-2xl hover:-translate-y-1">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                                <img
                                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover hover:scale-110 transition-transform duration-500"
                                    src={prod.image1}
                                    alt={prod.title1}
                                />
                                <div className="text-center sm:text-left">
                                    <Link href="#">
                                        <span className="text-lg sm:text-xl font-semibold text-rose-700 hover:text-green-700">{prod.name}</span>
                                    </Link>
                                    <Link href={prod.link1}>
                                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 hover:text-violet-400 mt-2">{prod.title1}</h1>
                                    </Link>
                                    <p className="text-gray-700 mt-2 text-sm sm:text-base">{prod.description1}</p>
                                    <Link href={prod.link1} className="text-sky-500 hover:text-fuchsia-950 font-semibold mt-2 inline-block">
                                        Read More...
                                    </Link>
                                    <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-6 space-y-2 sm:space-y-0 mt-4">
                                        <div className="flex items-center space-x-2">
                                            <FaBookOpen className="text-rose-700" />
                                            <span className="text-sm sm:text-lg font-medium text-rose-700">{prod.reading_time}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <FaCommentAlt className="text-violet-700" />
                                            <span className="text-sm sm:text-lg font-medium text-violet-700">0 comments</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center mt-8 sm:mt-12">
                    <Link href="/load_more" className="bg-[#323232] text-[#DDD0C8] font-semibold py-3 px-6 rounded-lg hover:bg-[#DDD0C8] hover:text-white transition-colors duration-300 text-base sm:text-xl">
                        Load More
                    </Link>
                </div>
            </div>
        </Layout>
    );
};

export default Artificial_Intelligence;