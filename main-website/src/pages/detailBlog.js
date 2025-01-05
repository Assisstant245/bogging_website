import Layout from "@/components/Shared/Layout";
import Link from 'next/link';
import { FaClock, FaThumbsUp, FaTwitter, FaCloud, FaTools, FaLightbulb } from 'react-icons/fa';
import Image from 'next/image';

export default function DetailBlog() {
    return (
        <Layout>
            <div className="max-w-6xl mx-auto p-6 bg-white dark:bg-black text-black dark:text-white mt-20">
                <div className="flex flex-row space-x-20"> {/* Increased space between left and right sides */}
                    {/* Left Side - Blog Content */}
                    <div className="w-2/3"> {/* Reduced width */}


                        {/* Meta Info */}
                        <div className="flex items-center space-x-4 text-blue-500 dark:text-gray-400 text-sm mb-4">
                            <span>Ayesha Siddique</span>
                            <span className="text-black">/</span>
                            <span className="text-black">Oct 17, 2024</span>
                            <span className="text-black">/</span>
                            <Link href="#likes" className="flex items-center space-x-1">
                                <FaThumbsUp className="text-blue-500 dark:text-gray-400" /> {/* Like icon */}
                                <span>3 likes</span>
                            </Link>
                        </div>
                        {/* Title */}
                        <h1 className="text-3xl font-bold mb-4">Introduction to Cloud Computing</h1>
                        {/* Reading Time, Tags, and Share Section */}
                        <div className="flex items-center justify-between w-full p-4 mb-6 bg-gray-50 dark:bg-gray-800  dark:border-gray-600 rounded-lg shadow-md">
                            {/* Reading Time and Tags */}
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2 bg-blue-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                                    <FaClock className="text-blue-500" />
                                    <span className="text-sm text-black dark:text-gray-300">10 min read</span>
                                </div>
                                <div className="flex items-center space-x-2 ml-6">
                                    <FaCloud className="text-blue-500" />
                                    <Link href="/blog/introduction-to-cloud-computing" className="text-sm text-blue-600 underline hover:text-blue-800 transition-colors">
                                        Cloud Computing
                                    </Link>
                                    <Link href="/blog/cloud-services" className="text-sm text-blue-600 underline hover:text-blue-800 transition-colors">
                                        Services
                                    </Link>
                                    <Link href="/blog/cloud-best-practices" className="text-sm text-blue-600 underline hover:text-blue-800 transition-colors">
                                        Practices
                                    </Link>
                                </div>
                            </div>

                            {/* Share Section */}
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-2">
                                    <FaTwitter className="text-blue-500" />
                                    <span className="text-sm text-black dark:text-gray-300">Share on</span>
                                </div>
                                <Link href="#" className="text-sm text-blue-600 underline hover:text-blue-800 transition-colors">
                                    Twitter
                                </Link>
                                <span className="text-sm text-gray-400">,</span>
                                <Link href="#" className="text-sm text-blue-600 underline hover:text-blue-800 transition-colors">
                                    LinkedIn
                                </Link>
                            </div>
                        </div>

                        {/* Summary */}
                        <p className="text-lg mb-6 text-black dark:text-gray-300">
                            <strong className="uppercase text-black">Quick Summary ↬ </strong>
                            Cloud computing is a technology that allows for the delivery of computing services such as servers, storage, databases, networking, software, and more, over the internet (&quot;the cloud&quot;). It enables businesses and individuals to access these resources on-demand, without the need for physical infrastructure, providing flexibility, scalability, and cost efficiency. In this article, we&apos;ll explore how cloud computing works, its key components, and why it&apos;s becoming a fundamental part of modern IT strategies.
                        </p>
                        <hr className="my-8 border-gray-500 dark:border-gray-400" />

                        {/* Detailed Blog Content */}
                        <div className="mt-8">
                            <h2 className="text-2xl font-bold mb-4">What is Cloud Computing?</h2>
                            <p className="mb-4 text-gray-700 dark:text-gray-300">
                                Cloud computing refers to the use of remote servers hosted on the internet to store, manage, and process data, rather than a local server or a personal computer. It provides a more efficient way for companies to manage their resources, scale their operations, and reduce costs associated with IT infrastructure.
                            </p>

                            <h2 className="text-2xl font-bold mb-4">Benefits of Cloud Computing</h2>
                            <ul className="list-disc pl-6 mb-4 text-gray-700 dark:text-gray-300">
                                <li><strong>Scalability:</strong> Easily scale up or down resources based on demand.</li>
                                <li><strong>Cost Efficiency:</strong> Pay only for the resources you use, reducing upfront capital expenses.</li>
                                <li><strong>Accessibility:</strong> Access data and applications from anywhere with an internet connection.</li>
                                <li><strong>Security:</strong> Benefit from advanced security features and regular updates.</li>
                            </ul>

                            <h2 className="text-2xl font-bold mb-4">Types of Cloud Computing</h2>
                            <p className="mb-4 text-gray-700 dark:text-gray-300">
                                There are three main types of cloud computing:
                            </p>
                            <ul className="list-disc pl-6 mb-4 text-gray-700 dark:text-gray-300">
                                <li><strong>Infrastructure as a Service (IaaS):</strong> Provides virtualized computing resources over the internet.</li>
                                <li><strong>Platform as a Service (PaaS):</strong> Offers hardware and software tools over the internet, typically used for application development.</li>
                                <li><strong>Software as a Service (SaaS):</strong> Delivers software applications over the internet, on a subscription basis.</li>
                            </ul>

                            <h2 className="text-2xl font-bold mb-4">Conclusion</h2>
                            <p className="mb-4 text-gray-700 dark:text-gray-300">
                                Cloud computing continues to evolve, providing innovative solutions for businesses to stay competitive in the digital age. Understanding its fundamental concepts and benefits is essential for anyone looking to leverage the cloud for personal or professional growth.
                            </p>
                        </div>
                    </div>

                    {/* Right Side - Author Info */}
                    <div className="sm:hidden w-1/3"> {/* Increased width */}
                        <div className="flex flex-col items-start space-y-6 mt-8">
                            <div className="relative rounded-full overflow-hidden w-40 h-40 border-4 border-black shadow-lg transition-all duration-300 group">
                                <Image
                                    src="/images/ayesha-profile.jpg" // Replace with the actual path to the avatar image
                                    alt="Author's avatar"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    className="transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">About the Author</h3>
                                <p className="text-black dark:text-black-400 mt-2">
                                    I Code. I Write. Meme Rules. Ok, but seriously, I’m a web and mobile developer who writes a lot. In my spare time, I like to
                                    build products that would ... <Link href="#" className="text-blue-500">More about Ayesha Siddique</Link>
                                </p>
                            </div>

                            {/* Newsletter Subscription */}
                            <div className="mt-6 w-full ">
                                <h3 className="text-3xl font-bold ">Email Newsletter</h3>
                                <form className="flex mt-2">
                                    <input
                                        type="email"
                                        placeholder="Your email"
                                        className="w-full p-2 border-t border-b border-l border-gray-400 dark:bg-gray-800 dark:text-white focus:outline-none"
                                    />
                                    <button
                                        type="submit"
                                        className="p-2 bg-blue-600 text-white hover:bg-blue-700"
                                    >
                                        Meow!
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
