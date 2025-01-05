import React from 'react';
import { FaCommentAlt, FaBookOpen } from 'react-icons/fa';
import Layout from '@/components/Shared/Layout';
import Link from 'next/link';
import Image from 'next/image';
import  { useState, useEffect } from 'react';
const data = [
    // Ayesha's Blogs (Blockchain-related)
    {
        name: 'Ayesha',
        title1: 'Introduction to Blockchain Technology',
        description1: 'Discover the basics of blockchain technology, its core principles, and its potential to revolutionize industries like finance, healthcare, and logistics.',
        image1: '/images/ayesha-profile.jpg',  // Update with profile image URL
        link1: '/blockchain_introduction',
        reading_time: 'Read in 15 min'
    },
    {
        name: 'Ayesha',
        title1: 'Blockchain Trends to Watch in 2024',
        description1: 'Stay updated on the latest trends in blockchain technology for 2024, from decentralized finance (DeFi) to non-fungible tokens (NFTs) and beyond.',
        image1: '/images/ayesha-profile.jpg',  // Update with profile image URL
        link1: '/blockchain_trends_2024',
        reading_time: 'Read in 18 min'
    },

    // Sumaira's Blogs (Artificial Intelligence-related)
    {
        name: 'Sumaira',
        title1: 'A Beginner’s Guide to Artificial Intelligence',
        description1: 'Learn the basics of artificial intelligence, including machine learning, neural networks, and how AI is being used to solve complex problems across industries.',
        image1: '/images/sumaira-profile.jpg',  // Update with profile image URL
        link1: '/ai_guide',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'AI and Its Role in Healthcare Innovation',
        description1: 'Explore how artificial intelligence is transforming the healthcare industry, from diagnostic tools to personalized treatment plans and robotic surgeries.',
        image1: '/images/sumaira-profile.jpg',  // Update with profile image URL
        link1: '/ai_healthcare_innovation',
        reading_time: 'Read in 19 min'
    },

    // Iqra's Blogs (Cloud Computing-related)
    {
        name: 'Iqra',
        title1: 'How to Build Your First Web Application Using Cloud Computing',
        description1: 'Learn how to leverage cloud computing services to build, deploy, and scale your first web application with ease.',
        image1: '/images/iqra-profile.jpg',  // Update with profile image URL
        link1: '/web_app_cloud_guide',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Iqra',
        title1: 'Cloud Security: Best Practices for Protecting Your Data',
        description1: 'Understand the top cloud security practices that organizations must follow to ensure the safety and privacy of their data in the cloud.',
        image1: '/images/iqra-profile.jpg',  // Update with profile image URL
        link1: '/cloud_security_tips',
        reading_time: 'Read in 16 min'
    },
    {
        name: 'Iqra',
        title1: 'Top Cloud Providers in 2024: AWS, Azure, and Google Cloud',
        description1: 'Compare the top cloud providers and find out which one is best suited for your organization based on features, pricing, and services.',
        image1: '/images/iqra-profile.jpg',  // Update with profile image URL
        link1: '/top_cloud_providers_2024',
        reading_time: 'Read in 18 min'
    },

    // Sumaira's Additional Blog (AI-related)
    {
        name: 'Sumaira',
        title1: 'Understanding the Ethics of Artificial Intelligence',
        description1: 'Dive into the ethical implications of artificial intelligence, including privacy concerns, bias in algorithms, and the future of AI regulations.',
        image1: '/images/sumaira-profile.jpg',  // Update with profile image URL
        link1: '/ai_ethics_guide',
        reading_time: 'Read in 17 min'
    }
];

const IT= () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null; // Optionally return a loading state here
    }
    return (
        <Layout>
        <div className="container mx-auto m-12">
            <div className="flex flex-col mt-28">
                {/* Loop through the data */}
                {data.map((prod, index) => (
                    <div
                        key={index}
                        className="w-full mb-4 flex flex-col lg:flex-row justify-between bg-white p-6 rounded-lg shadow-lg transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    >
                        {/* Profile Picture Section */}
                        <div className='flex-shrink-0 mb-4 lg:mb-0 lg:mr-6'>
                            <Link href={prod.link1}>
                                <Image
                                    className="w-[80px] h-[80px] rounded-full object-cover hover:scale-110 transition-transform duration-500"
                                    src={prod.image1}
                                    alt={prod.title1}
                                    width={80}
                                    height={60}
                                    priority
                                />
                            </Link>
                        </div>
    
                        {/* Blog Content Section */}
                        <div className="flex-grow mb-4">
                            <Link className="mb-5 text-2xl font-bold tracking-tight text-blue-400 dark:text-white" href={prod.link1}>
                                {prod.name}
                            </Link>
                            <Link href={prod.link1}>
                                <h1 className="mb-2 text-2xl font-bold tracking-tight text-black dark:text-white">
                                    {prod.title1}
                                </h1>
                            </Link>
                            <p className="mb-3 font-normal text-black dark:text-gray-400">{prod.description1}</p>
                            <Link className='text-blue-400 font-bold text-lg' href={prod.link1}>
                                Read More...
                            </Link>
                        </div>
    
                        {/* Reading Time and Comments Section */}
                        <div className='flex items-center justify-between mt-4 lg:mt-0'>
                            <div className='flex items-center space-x-2'>
                                <FaBookOpen className='text-black dark:text-gray-300' />
                                <span className='font-medium text-lg text-black dark:text-gray-300'>{prod.reading_time}</span>
                            </div>
                            <div className='flex items-center space-x-2'>
                                <FaCommentAlt className='text-black dark:text-gray-300' />
                                <span className='font-medium text-lg text-black dark:text-gray-300'>0 comments</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
    
            {/* Load More Button */}
            <div className="flex justify-center mt-8">
                <Link href="/load_more" className="bg-black text-white font-semibold py-3 px-6 rounded-lg hover:scale-105 transition-colors duration-300 text-xl">
                    Load More
                </Link>
            </div>
        </div>
    </Layout>
    
    );
}


export default IT;
