import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/Shared/Layout";
import Loader from "@/components/Shared/Loader";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { FaCommentAlt, FaBookOpen } from "react-icons/fa";

const Blog = () => {
  const router = useRouter();
  const { slug } = router.query;

  const [blogs, setBlogs] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchBlogs = async (page = 1) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}getAllBlogs`,
        {
          params: { page, per_page: 4 }, // Fetch 4 blogs per page
        }
      );

      setBlogs((prevBlogs) => [...prevBlogs, ...response.data.data]);
      setComments((prevComments) => [
        ...prevComments,
        ...Array(response.data.data.length).fill(0),
      ]);

      setHasMore(response.data.current_page < response.data.last_page); // Check if there are more pages
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(currentPage); // Fetch initial blogs
  }, []);

  const loadMore = () => {
    setCurrentPage((prevPage) => {
      const nextPage = prevPage + 1;
      fetchBlogs(nextPage);
      return nextPage;
    });
  };

  if (loading && blogs.length === 0) return <Loader loading={loading} />;

  if (!blogs.length) return <p>No blogs found.</p>;

  return (
    <Layout>
      <div className="m-12 mr-8">
        <div className="flex flex-wrap justify-between mt-28">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="w-full sm:w-full sm:flex-col flex-col lg:w-full  lg:mx-16 mb-4 p-4 flex lg:flex-row justify-between 
                transform transition-all duration-300 hover:shadow-lg hover:shadow-gray-500/50 hover:-translate-y-1 
                bg-white"
            >
              <div className="g-0 p-8">
                <Link href={`/teams/${blog.team.slug}`}>
                  <Image
                    className="md:w-[150px] md:h-[150px] w-[140px] h-[140px] lg:w-[150px] lg:h-[100px] rounded-full object-cover hover:scale-110 transition-transform duration-500"
                    src={blog.team.img}
                    width={100}
                    height={100}
                    alt={`${blog.team.name}'s blog`}
                    priority
                  />
                </Link>
              </div>
              <div className="mb-4">
                <Link href={`/teams/${blog.team.slug}`}>
                  <h2 className="mb-5 text-2xl font-bold tracking-tight text-blue-400">
                    {blog.team.name}
                  </h2>
                </Link>
                <Link href={`/blogs/${blog.slug}`}>
                  <h1 className="mb-2 text-2xl font-bold tracking-tight text-black">
                    {blog.title}
                  </h1>
                </Link>
                <p className="mb-3 font-normal text-black text-justify">
                  {blog.summary.split(" ").slice(0, 30).join(" ")}...
                </p>
                <Link
                  className="text-blue-400 font-bold text-lg"
                  href={`/blogs/${blog.slug}`}
                >
                  Continue Reading...
                </Link>
                <div className="flex flex-row justify-center items-center space-x-8 bg-white p-4 mt-8 hover:shadow-xl transition duration-300">
                  <div className="flex items-center space-x-2">
                    <FaBookOpen className="text-black" />
                    <span className="font-medium text-lg text-black">
                      {`Read in ${Math.floor(Math.random() * 10) + 5} min`}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaCommentAlt className="text-black" />
                    <span className="font-medium text-lg text-black">
                      {comments[blog.id - 1]} comments
                    </span>
                  </div>
                </div>
                <hr className="mt-10 border-gray-200" />
              </div>
            </div>
          ))}
        </div>
        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={loadMore}
              className="bg-black text-white font-semibold py-3 px-6 rounded-lg hover:scale-105 transition duration-300 text-xl"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Blog;
