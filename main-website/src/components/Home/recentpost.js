import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";

export default function RecentPost() {
  const [blogPost, setBlogPost] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchTrendingBlogs = async (page = 1) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}getTrendingBlogs`,
        {
          params: { page, per_page: 3 }, // Fetch 3 blogs per page
        }
      );

      const newBlogs = response.data.data;

      setBlogPost((prevBlogs) => [...prevBlogs, ...newBlogs]);
      setHasMore(response.data.current_page < response.data.last_page);
    } catch (error) {
      console.error("Error fetching trending blogs:", error);
    }
  };

  useEffect(() => {
    fetchTrendingBlogs();
  }, []);

  const loadMoreBlogs = () => {
    fetchTrendingBlogs(currentPage + 1);
    setCurrentPage((prevPage) => prevPage + 1);
  };

  return (
    <div className="container mx-auto py-12 px-4 md:px-8">
      <h1 className="text-4xl font-bold text-center text-[#323232] mb-10">
        Trending Blogs
      </h1>
      {/* Responsive grid layout for the blog cards */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        {blogPost.map((card) => (
          <div
            key={card.id}
            className="relative border border-gray-300 overflow-hidden rounded-lg transform hover:scale-105 transition-transform duration-300"
          >
            <div className="relative h-48 w-full">
              <Image
                src={card.thumbnail}
                alt={card.title}
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-300 hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50 hover:opacity-75 transition-opacity duration-300"></div>
            </div>
            <div className="p-6 bg-white">
              {/* Title as a clickable link with hover effect */}
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                <Link
                  href={`/blogs/${card.slug}`}
                  className="hover:text-blue-500 transition-colors duration-300"
                >
                  {card.title}
                </Link>
              </h3>
              {/* Category link */}
              <div className="flex space-x-2">
                <span className="text-blue-600 text-sm">
                  <Link
                    href={`/blogs/${card.category.slug}`}
                    className="flex items-center hover:text-blue-500 transition-colors duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-1 text-blue-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5 13l4 4L19 7l-1.414-1.414L9 14.172l-3.586-3.586L5 13z"
                      />
                    </svg>
                    {card.category.name}
                  </Link>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Load More Button */}
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMoreBlogs}
            className="bg-black text-white font-semibold py-3 px-6 rounded-lg hover:scale-105 transition-colors duration-300 text-xl"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
