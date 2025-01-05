import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import Link from "next/link";

export default function AutoSlider() {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const scrollSpeed = 1; // Speed of the scroll
  const [blogPosts, setBlogPosts] = useState([]);

  // Fetch blog posts on component mount
  useEffect(() => {
    const fetchTrendingBlogs = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}getLatestBlogs`
        );
        const trendingBlogs = response.data.latest_blogs;

        const formattedBlogs = trendingBlogs.map((blog) => ({
          id: blog.id,
          title: blog.title,
          slug: blog.slug,
          thumbnail: blog.thumbnail,
          category: blog.category.name,
        }));

        setBlogPosts(formattedBlogs);
      } catch (error) {
        console.error("Error fetching trending blogs:", error);
      }
    };

    fetchTrendingBlogs();
  }, []);

  // Scrolling effect
  useEffect(() => {
    let animationFrameId;

    const startScrolling = () => {
      if (!containerRef.current || isPaused) return;

      containerRef.current.scrollLeft += scrollSpeed;
      if (
        containerRef.current.scrollLeft >=
        containerRef.current.scrollWidth / 2
      ) {
        containerRef.current.scrollLeft = 0;
      }
      animationFrameId = requestAnimationFrame(startScrolling);
    };

    animationFrameId = requestAnimationFrame(startScrolling);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  return (
    <div className="mt-12">
      <h2 className="text-2xl md:text-4xl font-bold text-center text-[#323232] mb-6 md:mb-10">
        Latest Blog Posts
      </h2>
      <div
        className="relative overflow-hidden w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        ref={containerRef}
      >
        <div
          className="flex space-x-4 md:space-x-6 lg:space-x-8"
          style={{ width: "200%" }}
        >
          {blogPosts.concat(blogPosts).map((post, index) => (
            <div
              key={index}
              className="relative w-48 sm:w-60 md:w-72 lg:w-80 h-36 sm:h-40 md:h-48 lg:h-56 rounded-lg overflow-hidden shadow-lg group flex-shrink-0 bg-gradient-to-br from-gray-100 to-white hover:shadow-xl transition-shadow duration-300"
            >
              <Link
                href={`/blogs/${post.slug}`}
                className="hover:text-blue-500 transition-colors duration-300"
              >
                <div className="w-full h-full relative">
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="rounded-lg transition-transform duration-300 group-hover:scale-105 object-cover"
                  />
                </div>
                {/* Decorative double-line borders at the top */}
                <div className="absolute -top-1 sm:-top-2 left-0 w-full border-t-2 sm:border-t-4 border-double border-blue-500"></div>
                <div className="absolute -top-3 sm:-top-4 left-0 w-full border-t-2 sm:border-t-4 border-double border-green-500"></div>
                <div className="absolute bottom-2 left-2 bg-white/90 px-3 py-1 rounded-full text-gray-900 font-semibold text-xs sm:text-sm shadow-sm">
                  {post.title}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
