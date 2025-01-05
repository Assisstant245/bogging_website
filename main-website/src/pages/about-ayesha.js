import React from 'react';
import { FaCommentAlt, FaThumbsUp, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';
import Layout from '@/components/Shared/Layout';

const data = [
    {
        name: 'Ayesha',
        title1: 'Blockchain Security: How Blockchain Protects Against Fraud',
        description1: 'Security is one of the key benefits of blockchain. This topic explores how blockchain technology provides tamper-resistant transaction records, protects data through cryptographic methods, and offers solutions to mitigate fraud in financial systems, voting processes, and more.',
        profilePhoto: '/images/ayesha-profile.jpg',
        link1: '/cloud_computing',
        reading_time: 'Read in 20 min'
    },
    {
        name: 'Sumaira',
        title1: 'Blockchain for Supply Chain Management',
        description1: 'Blockchain provides transparency, traceability, and accountability in supply chains. This article discusses how blockchain is being used to track the movement of goods, verify authenticity, and ensure fair practices from the point of origin to the end consumer.',
        profilePhoto: '/images/sumaira-profile.jpg',
        link1: '/ai_guide',
        reading_time: 'Read in 20 min'
    },
    // More data here...
];

const about_Ayesha = () => {
  return (
    <>
      <Layout>
        <div className="flex flex-col md:flex-row w-11/12 lg:w-4/5 mx-auto mt-12 md:mt-24">
          {/* Main Content Section */}
          <div className="w-full md:w-3/4 pr-0 md:pr-8 mb-8 md:mb-0">
            <div className="relative">
              <input
                type="text"
                className="border border-gray-300 w-full rounded-lg py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search..."
              />
            </div>

            <div className="flex justify-between mt-6 md:mt-10">
              <div>
                <h1 className="font-bold text-2xl md:text-4xl">Blockchain</h1>
              </div>
              <div>
                <h1 className="font-bold text-lg md:text-2xl">176 Articles</h1>
              </div>
            </div>

            {data.map((prod, index) => (
              <div
                className="border mt-8 md:mt-12 flex flex-col transform transition-all duration-300 hover:shadow-lg hover:shadow-gray-500/50 hover:-translate-y-1 bg-white"
                key={index}
              >
                <div className="flex justify-between mb-2 mt-4 p-4 md:p-8">
                  <div>
                    12 hours
                    <button className="border rounded-full px-4 py-2 md:px-6 mx-2 md:mx-4">new</button>
                  </div>
                  <div>Technology</div>
                </div>
                <hr className="mt-2 m-4 md:m-8 border-gray-200" />
                <div className="m-4 md:m-8">
                  <h1 className="font-bold text-2xl md:text-4xl my-4 hover:text-gray-300">{prod.title1}</h1>
                  <p>{prod.description1}</p>
                </div>
                <div className="flex justify-between">
                  <button className="m-4 border rounded-full px-6 py-2 md:px-8 md:py-4 hover:text-gray-300">
                    Read More
                  </button>
                  <div className="flex mx-4 md:mx-8 mt-4 md:mt-8">
                    <div className="flex items-center">
                      <FaCommentAlt className="text-black dark:text-gray-300 mt-2 m-2 md:m-4 hover:text-gray-300" />
                      <span className="font-medium text-lg text-black dark:text-gray-300 hover:text-gray-300">
                        comments
                      </span>
                    </div>
                    <div className="flex items-center ml-4">
                      <FaThumbsUp className="text-black dark:text-gray-300 mt-2 m-2 md:m-4 hover:text-gray-300" />
                      <span className="font-medium text-lg text-black dark:text-gray-300 hover:text-gray-300">
                        likes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* About Section (New Card) */}
         <div className="w-full md:w-1/4 flex flex-col bg-gray-50 h-auto md:h-[700px] md:w-[350px] p-6 rounded-lg shadow-lg transition-shadow duration-300 hover:shadow-2xl">
  <div>
    <h2 className="font-bold text-xl md:text-2xl mb-4 text-center text-gray-800">Author Ayesha</h2>
    <div className="flex justify-center">
      <img
        className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover shadow-lg transform transition-transform duration-500 hover:scale-105"
        src="/images/ayesha-profile.jpg"
        alt="Ayesha Profile"
      />
    </div>
    <p className="text-gray-700 text-center mt-4 text-sm md:text-base leading-relaxed">
      Ayesha is a blockchain enthusiast and technology expert who enjoys writing about emerging technologies.
    </p>
    <a
      href="#"
      className="block text-center mt-4 text-blue-600 font-semibold hover:text-blue-500 transition-colors"
    >
      Learn more about Ayesha
    </a>
  </div>

  <hr className="mt-8 md:mt-12 border-gray-300" />

  <div className="mt-8 md:mt-12 mx-6 md:mx-8 text-center">
    <h2 className="font-bold text-xl md:text-2xl mb-4 text-gray-800">Follow me</h2>
    <ul className="flex justify-center space-x-6">
      {/* LinkedIn */}
      <li>
        <a
          href="https://www.linkedin.com/in/ayesha-siddique-60265025b/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 transform transition-transform duration-300 hover:scale-125 hover:text-blue-600"
        >
          <FaLinkedin className="text-3xl md:text-4xl" />
        </a>
      </li>

      {/* Email */}
      <li>
        <a
          href="mailto:ayeshasiddique9241@gmail.com"
          className="text-gray-500 transform transition-transform duration-300 hover:scale-125 hover:text-red-600"
        >
          <FaEnvelope className="text-3xl md:text-4xl" />
        </a>
      </li>

      {/* Twitter */}
      <li>
        <a
          href="https://twitter.com/your-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 transform transition-transform duration-300 hover:scale-125 hover:text-blue-400"
        >
          <FaTwitter className="text-3xl md:text-4xl" />
        </a>
      </li>
    </ul>
  </div>
</div>

        </div>

        {/* Pagination Section */}
        <div className="flex justify-center mt-8 md:mt-12 mb-12">
          <nav aria-label="Page navigation">
            <ul className="inline-flex items-center">
              <li>
                <button
                  className="px-2 md:px-3 py-2 mx-1 text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700"
                  disabled
                >
                  Previous
                </button>
              </li>
              <li>
                <button className="px-2 md:px-3 py-2 mx-1 text-white bg-gray-500 border border-gray-300 rounded hover:text-gray-300">
                  1
                </button>
              </li>
              <li>
                <button className="px-2 md:px-3 py-2 mx-1 text-gray-500 bg-white border border-gray-300 rounded hover:bg-gray-100 hover:text-gray-700">
                  2
                </button>
              </li>
              <li>
                <button className="px-2 md:px-3 py-2 mx-1 text-gray-500 bg-white border border-gray-300 rounded hover:bg-gray-100 hover:text-gray-700">
                  3
                </button>
              </li>
              <li>
                <button className="px-2 md:px-3 py-2 mx-1 text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700">
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </Layout>
    </>
  );
};

export default about_Ayesha;
