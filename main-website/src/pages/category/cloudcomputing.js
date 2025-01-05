import React from 'react';
import { FaCommentAlt, FaBookOpen } from 'react-icons/fa';
import Layout from '@/components/Shared/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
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
                                    src={prod.profilePhoto}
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

export default Cloud_Computing;
