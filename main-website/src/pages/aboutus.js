import React, { useEffect } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
import { FaLightbulb, FaShieldAlt, FaUsers, FaHandsHelping, FaBalanceScale, FaLeaf, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'; // Importing necessary icons
import Layout from '@/components/Shared/Layout';
import Image from 'next/image';
import Link from 'next/link';
import TeamRoundCards from '../components/Home/TeamCard';

export default function AboutUs() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <Layout>
      <div className="flex flex-col md:flex-row items-center justify-between container mx-auto px-4 md:px-6 py-10 mt-24">
        {/* First Column - Welcome Section */}
        <div className="flex-1 md:mr-7 mb-6 md:mb-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-black animate__animated animate__fadeInDown">
            Welcome Here!
          </h1>
          <p className="text-base sm:text-md md:text-lg mb-12 text-black" data-aos="fade-up">
            We are thrilled to have you in our vibrant community. Join us to connect, inspire, and empower each other.
          </p>
          <Link
            href="/signup"
            className="bg-black text-white font-semibold   py-3 px-6 rounded-lg hover:scale-105 transform transition-transform duration-300 text-lg sm:text-xl md:text-xl"
            data-aos="fade-up"
          >
            Get Started
          </Link>
        </div>
        {/* Second Column - Images Section */}
        <div className="flex-1 grid grid-cols-1 gap-2 mt-8 md:mt-0">
          <div className="relative w-full h-80 sm:h-96 md:h-[28rem] lg:h-[32rem] overflow-hidden">
            <Image
              src="/images/About.jpeg"
              alt="Description 1"
              width={800}
              height={300}
              className="object-cover w-full h-full rounded-lg transform transition-transform duration-300 hover:scale-110 mt-2 ml-2"
            />
          </div>
        </div>

      </div>

      {/* Third Section */}
      <div className="w-full flex flex-col mt-7 mb-8 items-center py-16 bg-white">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl mx-auto px-4">

    {/* First Column - Images with Unique Arrangement */}
    <div className="py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {/* Image 1 - Responsive spanning */}
                <div className="relative h-48 sm:col-span-1 md:col-span-1 lg:col-span-2 shadow-2xl overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                    <Image
                        src="/images/im1.webp"
                        alt="Image 1"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Image 2 */}
                <div className="relative h-48 sm:col-span-1 md:col-span-1 lg:col-span-1 shadow-2xl overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                    <Image
                        src="/images/im2.webp"
                        alt="Image 2"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Image 3 - Larger on large screens */}
                <div className="relative h-48 sm:col-span-2 md:col-span-2 lg:col-span-3 shadow-2xl overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                    <Image
                        src="/images/im3.webp"
                        alt="Image 3"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Image 4 */}
                <div className="relative h-48 sm:col-span-1 md:col-span-1 lg:col-span-2 shadow-2xl overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                    <Image
                        src="/images/im6.webp"
                        alt="Image 4"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Image 5 - Larger span for emphasis */}
                <div className="relative h-48 sm:col-span-2 md:col-span-2 lg:col-span-3 shadow-2xl overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                    <Image
                        src="/images/im.webp"
                        alt="Image 5"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Image 6 */}
                <div className="relative h-48 sm:col-span-1 md:col-span-1 lg:col-span-1 shadow-2xl overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                    <Image
                        src="/images/im5.webp"
                        alt="Image 6"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    {/* Second Column - Our Story Section */}
    <div className="flex flex-col items-center p-6 bg-black rounded-lg shadow-lg transition-shadow duration-300 hover:shadow-2xl mx-auto w-full md:max-w-4xl">
      <h2 className="text-3xl md:text-4xl text-white font-bold mb-4 border-b-2 border-gray-600 pb-2 text-center">Our Story</h2>
      <p className="text-lg md:text-xl text-white text-justify leading-relaxed">
        In today&apos;s fast-paced tech world, staying ahead requires more than just knowledge—it demands passion, curiosity, and insight into the future. ITSizzle was created to explore and share the wonders of the digital age. 
        Born from a vision to unite tech enthusiasts and professionals, ITSizzle is a hub for reliable, accessible information on IT, Cloud Computing, Artificial Intelligence, and Blockchain. Our goal is simple: to bridge the gap between complex technological advances and everyday understanding. 
        Through well-researched articles and practical guides, ITSizzle has become a trusted resource, inspiring innovation and sparking conversations. We&apos;re more than a blog—we&apos;re a community committed to helping readers glimpse the future of IT.
      </p>
    </div>

  </div> 
</div>


      {/* Values Section */}
      <div className="py-16">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black">Our Values</h2>
          <p className="text-lg text-black mt-4">
            We are committed to a set of core values that drive everything we do.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-[90%] mx-auto">
          {/* Value Card 1 */}
          <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <div className="mb-4">
              <FaLightbulb className="text-yellow-500 text-6xl transition-all duration-300 hover:scale-110 hover:text-orange-500" /> {/* Innovation Icon with animation */}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Innovation</h3>
            <p className="text-black text-center">
              We foster creativity and strive for excellence through continuous innovation.
            </p>
          </div>

          {/* Value Card 2 */}
          <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <div className="mb-4">
              <FaShieldAlt className="text-blue-500 text-6xl transition-all duration-300 hover:scale-110 hover:text-indigo-500" /> {/* Integrity Icon with animation */}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Integrity</h3>
            <p className="text-black text-center">
              We uphold honesty, transparency, and strong moral principles in every action we take.
            </p>
          </div>

          {/* Value Card 3 */}
          <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <div className="mb-4">
              <FaUsers className="text-green-500 text-6xl transition-all duration-300 hover:scale-110 hover:text-teal-500" /> {/* Customer Focus Icon with animation */}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Customer Focus</h3>
            <p className="text-black text-center">
              We place our customers at the center of everything we do, aiming to meet their needs effectively.
            </p>
          </div>

          {/* Value Card 4 */}
          <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <div className="mb-4">
              <FaHandsHelping className="text-purple-500 text-6xl transition-all duration-300 hover:scale-110 hover:text-pink-500" /> {/* Collaboration Icon with animation */}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Collaboration</h3>
            <p className="text-black text-center">
              We believe in teamwork, fostering collaboration to achieve the best results.
            </p>
          </div>

          {/* Value Card 5 */}
          <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <div className="mb-4">
              <FaBalanceScale className="text-pink-500 text-6xl transition-all duration-300 hover:scale-110 hover:text-red-500" /> {/* Fairness Icon with animation */}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Fairness</h3>
            <p className="text-black text-center">
              We are committed to fairness in our interactions with clients and employees alike.
            </p>
          </div>

          {/* Value Card 6 */}
          <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <div className="mb-4">
              <FaLeaf className="text-green-600 text-6xl transition-all duration-300 hover:scale-110 hover:text-green-700" /> {/* Sustainability Icon with animation */}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Sustainability</h3>
            <p className="text-black text-center">
              We prioritize sustainable practices that protect our planet for future generations.
            </p>
          </div>
        </div>
      </div>

      <TeamRoundCards />
    </Layout>
  );
}; 