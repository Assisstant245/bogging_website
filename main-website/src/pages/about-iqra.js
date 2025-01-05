import React from 'react';
import { FaCommentAlt, FaBookOpen, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';
import Layout from '@/components/Shared/Layout';
import Link from 'next/link';
import Image from 'next/image';

const data = [
    {
        name: 'Iqra',
        title1: 'Latest Trends in Cloud Computing for 2024',
        description1: 'Explore the newest trends in cloud computing for 2024, including multi-cloud strategies, edge computing, and serverless architecture. Stay ahead in the evolving cloud landscape.',
        profilePhoto: '/images/iqra-profile.jpg',
        link1: '/cloud_trends_2024',
        reading_time: 'Read in 15 min'
    },
    {
        name: 'Iqra',
        title1: 'Understanding Cloud Security in the Modern Era',
        description1: 'This article delves into the essential security practices for protecting your data in the cloud. Learn about encryption, compliance, and security frameworks for cloud environments.',
        profilePhoto: '/images/iqra-profile.jpg',
        link1: '/cloud_security_tips',
        reading_time: 'Read in 18 min'
    },
    {
        name: 'Iqra',
        title1: 'How to Optimize Cloud Costs for Your Business',
        description1: 'Cloud cost optimization is critical for maximizing return on investment. Learn strategies to reduce cloud expenses, from autoscaling to using the right cloud provider services.',
        profilePhoto: '/images/iqra-profile.jpg',
        link1: '/cloud_cost_optimization',
        reading_time: 'Read in 12 min'
    },
    {
        name: 'Iqra',
        title1: 'A Guide to Cloud Migration: Best Practices',
        description1: 'Moving to the cloud can be complex. This guide offers a step-by-step approach to cloud migration, helping businesses make a smooth transition without compromising performance or security.',
        profilePhoto: '/images/iqra-profile.jpg',
        link1: '/cloud_migration_guide',
        reading_time: 'Read in 22 min'
    },
    {
        name: 'Iqra',
        title1: 'Top Cloud Providers Compared: AWS, Azure, and Google Cloud',
        description1: 'Compare the leading cloud providers—AWS, Azure, and Google Cloud—on services, pricing, and features to find out which platform is best for your business needs in 2024.',
        profilePhoto: '/images/iqra-profile.jpg',
        link1: '/cloud_providers_comparison',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Iqra',
        title1: 'The Role of Artificial Intelligence in Cloud Computing',
        description1: 'Discover how artificial intelligence is revolutionizing cloud computing with automation, predictive analytics, and improved cloud service management.',
        profilePhoto: '/images/iqra-profile.jpg',
        link1: '/ai_cloud_integration',
        reading_time: 'Read in 19 min'
    },
];

const Cloud_Computing = () => {
    return (
        <Layout>
        {/* New Section for Profile, About, and Contact */}
        <div className="relative bg-white shadow-lg py-16 mt-28 text-gray-800">
            <div className="container mx-auto flex flex-col md:flex-row items-center md:items-start gap-x-10">
                {/* Profile Picture Section */}
                <div className="flex-shrink-0 mt-6 relative rounded-full overflow-hidden border-4 border-[#DDD0C8] shadow-lg transition-all duration-300 hover:border-gray-900 group">
                    <Image
                        className="w-[150px] h-[150px] rounded-full object-cover shadow-xl transition-transform duration-500 hover:scale-105"
                        src="/images/iqra-profile.jpg"
                        height={300}
                        width={800}
                        alt="Profile Picture"
                    />
                </div>
    
                {/* About Section - Centered */}
                <div className="flex-grow text-center md:text-left">
                    <h3 className="text-blue-400 uppercase tracking-wider text-md mb-2">Author</h3>
                    <h2 className="text-black text-4xl font-bold mb-4 tracking-wide">Iqra Arshad</h2>
                    <p className="text-black text-lg leading-relaxed">
                        Iqra Arshad is a Cloud Computing Researcher and Blogger, passionate about exploring cloud technologies, including scalable infrastructures and security. Through her blog, she shares insights on emerging trends and innovative solutions, helping both tech enthusiasts and professionals stay informed about the evolving cloud landscape.
                    </p>
                </div>
    
                {/* Social Links Section */}
                <div className="flex-shrink-0 text-center md:text-right">
                    <h4 className="text-blue-400 uppercase tracking-wider text-md mb-4">Find Iqra Elsewhere:</h4>
                    <ul className="space-y-4 flex flex-col items-center">
                        {/* LinkedIn */}
                        <li>
                            <a
                                href="https://www.linkedin.com/in/iqra-arshad-20652425a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app "
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
                            >
                                <FaLinkedin className="text-4xl" />
                            </a>
                        </li>
    
                        {/* Email */}
                        <li>
                            <a
                                href="mailto:iqra@gmail.com"
                                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
                            >
                                <FaEnvelope className="text-4xl" />
                            </a>
                        </li>
    
                        {/* Twitter */}
                        <li>
                            <a
                                href="https://twitter.com/your-profile"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
                            >
                                <FaTwitter className="text-4xl" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    
        {/* Main Content Section */}
        <div className="container mx-auto px-4 my-12">
            <div className="flex flex-col items-center space-y-8">
                {data.map((prod) => (
                    <div 
                        key={prod.title1} 
                        className="w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden p-4 sm:p-6 transform transition-transform duration-300 hover:shadow-2xl hover:-translate-y-1">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                            <img
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover hover:scale-110 transition-transform duration-500"
                                src={prod.profilePhoto}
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

export default Cloud_Computing;