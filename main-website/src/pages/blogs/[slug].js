import React, { useEffect, useState } from "react";
import Layout from "@/components/Shared/Layout";
import Loader from "@/components/Shared/Loader";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import {
  FaCommentAlt,
  FaThumbsUp,
  FaBookOpen,
  FaCloud,
  FaClock,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BlogContent from "./comp/BlogContent";
import Head from "next/head";

const BlogCategoryOrDetail = () => {
  const router = useRouter();
  const { slug } = router.query;

  const [blogs, setBlogs] = useState([]);
  const [blogDetail, setBlogDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCategory, setIsCategory] = useState(false);

  const [email, setEmail] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [likes, setLikes] = useState(0); // State for likes
  const [userLiked, setUserLiked] = useState(false); // State to track if user has liked the post
  const [comments, setComments] = useState([]); // State for comments
  const [commentText, setCommentText] = useState(""); // Text for new comment

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        if (slug) {
          // Try fetching as a category first
          const categoryResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}getCategoryBySlug/${slug}`
          );
          const categoryId = categoryResponse.data.category?.id;

          if (categoryId) {
            // If category is found, fetch blogs under this category
            const blogsResponse = await axios.get(
              `${process.env.NEXT_PUBLIC_API_URL}getBlogsByCategory/${categoryId}`
            );
            setBlogs(blogsResponse.data.blogs);
            setIsCategory(true);
          } else {
            // If category is not found, try fetching as a blog post
            throw new Error("Category not found");
          }
        }
      } catch (categoryError) {
        console.warn(
          "Category not found, trying as blog post:",
          categoryError.message
        );

        // Try fetching as a blog post
        try {
          const blogResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}getBlogBySlug/${slug}`
          );
          setBlogDetail(blogResponse.data.blog);

          // Fetch like status
          const likeStatusResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}getLikeStatus/${blogResponse.data.blog.id}`
          );

          setLikes(likeStatusResponse.data.likes);
          setUserLiked(likeStatusResponse.data.userLiked);

          // Fetch comments for the blog post
          const commentsResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}getComments/${blogResponse.data.blog.id}`
          );
          setComments(commentsResponse.data.comments);

          setIsCategory(false);
        } catch (blogError) {
          console.error("Error fetching blog post:", blogError.message);
        }
      } finally {
        setLoading(false);
      }
    };

    if (router.isReady) {
      fetchContent();
    }
  }, [slug, router.isReady]);

  if (loading) return <Loader loading={loading} />;
  if (isCategory && !blogs.length)
    return <p>No blogs found in this category.</p>;
  if (!isCategory && !blogDetail) return <p>Blog post not found.</p>;

  const formattedDate = blogDetail?.created_at
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(blogDetail.created_at))
    : "";

  const notifySuccess = (message) => toast.success(message);
  const notifyError = (Err) => toast.error(Err);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}subscribe`,
        { email }
      );
      notifySuccess("Subscription successful!");
      setEmail(""); // Clear the input field after successful subscription
    } catch (error) {
      // Log the entire error response to debug
      console.error("Error:", error.response.data.errors);

      if (error.response) {
        // Check if the status is 422, which means validation error
        if (error.response.status === 422) {
          const errorMessages = error.response.data.errors;

          if (errorMessages && errorMessages.email) {
            // Display each error related to the email field
            errorMessages.email.forEach((err) => {
              notifyError(err);
            });
          } else {
            notifyError("Validation failed. Please check your input.");
          }
        } else {
          // For any other status code
          notifyError(`Error: ${error.response.statusText}`);
        }
      } else if (error.request) {
        // Error request was made but no response received
        notifyError("No response from server. Please try again later.");
      } else {
        // Something else went wrong in setting up the request
        notifyError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://yourfallbackurl.com";
  const blogUrl = `${siteUrl}/blogs/${slug}`;

  const handleLinkedinShare = () => {
    if (!blogUrl || blogUrl === "undefined") {
      console.error("Cannot share: blog URL is not defined.");
      return;
    }

    const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      blogUrl
    )}`;
    window.open(linkedinShareUrl, "_blank", "noopener,noreferrer");
  };

  const handleTwitterShare = () => {
    if (!blogUrl || blogUrl === "undefined") {
      console.error("Cannot share: blog URL is not defined.");
      return;
    }

    let twitterHandle = "";

    // Extracting the Twitter handle from the full URL
    if (blogDetail?.team.twitter) {
      try {
        const urlParts = new URL(blogDetail.team.twitter);
        twitterHandle = urlParts.pathname.replace("/", ""); // Remove the leading '/'
      } catch (error) {
        console.error("Invalid Twitter URL format:", error);
      }
    }

    const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      blogDetail?.title
    )}&url=${encodeURIComponent(blogUrl)}${
      twitterHandle ? `&via=${twitterHandle}` : ""
    }`;

    window.open(twitterShareUrl, "_blank", "noopener,noreferrer");
  };

  // Handle like button click
  const handleLike = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}toggleLike/${blogDetail.id}`
      );
      setUserLiked(!userLiked);
      setLikes((prevLikes) => (userLiked ? prevLikes - 1 : prevLikes + 1));
    } catch (error) {
      console.error("Error liking/unliking the post:", error);
      notifyError("Error processing like action.");
    }
  };

  // Handle adding a comment
  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      notifyError("Comment cannot be empty.");
      return;
    }

    // Check if username is in localStorage
    const userName = localStorage.getItem("userName") || "Anonymous";

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}addComment/${blogDetail.id}`,
        { content: commentText, author: userName }
      );

      setComments([response.data.comment, ...comments]); // Add new comment to comments list
      setCommentText(""); // Clear comment input
      notifySuccess("Comment added successfully!");
    } catch (error) {
      console.error("Error adding comment:", error);
      notifyError("Error adding comment.");
    }
  };

  return (
    <Layout>
      <Head>
        <title>{blogDetail?.title}</title>
        <meta property="og:title" content={blogDetail?.title} />
        <meta property="og:description" content={blogDetail?.summary} />
        <meta property="og:url" content={blogUrl} />
        <meta property="og:type" content="article" />
        <meta
          property="og:image"
          content={blogDetail?.image || "/default-image.jpg"}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blogDetail?.title} />
        <meta name="twitter:description" content={blogDetail?.summary} />
        <meta
          name="twitter:image"
          content={blogDetail?.image || "/default-image.jpg"}
        />
      </Head>
      <div className="">
        {isCategory ? (
          <div className="row flex mt-28">
            <div className="flex">
              <div className="flex w-full flex-wrap justify-between">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="w-full mb-4 sm:w-1/2 md:w-1/3 m-4 p-4 flex lg:w-full justify-between transform transition-all duration-300 hover:shadow-lg hover:shadow-gray-500/50 hover:-translate-y-1 bg-white"
                  >
                    <div className="g-0 p-8">
                      <Link href={`/teams/${blog.team.slug}`}>
                        <Image
                          className="w-[100px] h-[60px] rounded-full object-cover hover:scale-110 transition-transform duration-500"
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
                          <span className="font-medium text-lg text-black">{`Read in ${
                            Math.floor(Math.random() * 10) + 5
                          } min`}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FaCommentAlt className="text-black" />
                          <span className="font-medium text-lg text-black">
                            {0} comments
                          </span>
                        </div>
                      </div>
                      <hr className="mt-10 border-gray-200" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto p-6 sm:px-8 md:px-10 lg:px-12 bg-white dark:bg-black text-black dark:text-white mt-20">
            <div className="flex flex-col w-full md:flex-row space-x-8">
              {" "}
              {/* Increased space between left and right sides */}
              {/* Left Side - Blog Content */}
              <div className="lg:w-3/4 ">
                {" "}
                {/* Reduced width */}
                {/* Meta Info */}
                <div className="flex items-center space-x-4 text-blue-500 dark:text-gray-400 text-sm mb-4">
                  <span>{blogDetail?.team.name}</span>
                  <span className="text-black">/</span>
                  <span className="text-black">{formattedDate}</span>
                  <span className="text-black">/</span>
                  <button href="#likes" className="flex items-center space-x-1">
                    <FaThumbsUp
                      onClick={handleLike}
                      className="text-blue-500 dark:text-gray-400"
                    />{" "}
                    {/* Like icon */}
                    <span>{likes} likes</span>
                  </button>
                </div>
                <h1 className="text-3xl font-bold mb-4">{blogDetail?.title}</h1>
                <div className="w-full flex bg-blue-50 p-4 rounded-lg">
                  {" "}
                  {/* Added mr-8 here */}
                  {/* Reading Time and Tags */}
                  <div className="flex items-center mr-8 space-x-4">
                    <div className="flex items-center space-x-2 bg-blue-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                      <FaClock className="text-blue-500" />
                      <span className="text-sm text-black dark:text-gray-300">
                        10 min read
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 ml-6">
                      <FaCloud className="text-blue-500" />
                      <Link
                        href={`/blogs/${blogDetail?.category.slug}`}
                        className="text-sm text-blue-600 underline hover:text-blue-800 transition-colors"
                      >
                        {blogDetail?.category.name}
                      </Link>
                    </div>
                  </div>
                  {/* Share Section */}
                  <div className="flex items-center justify-center ml-auto mr-auto w-full">
                    <span className="text-sm text-black dark:text-gray-300 mt-4 md:px-8 sm:px-8 lg:space-x-4  lg:px-8">
                      Share on
                    </span>
                    <div className="flex flex-col lg:flex-row lg:space-x-8 ">
                      <span
                        onClick={handleTwitterShare}
                        className="text-sm text-blue-600 space-x-4 mt-4 underline hover:text-blue-800 transition-colors"
                      >
                        Twitter
                      </span>
                      <span
                        onClick={handleLinkedinShare}
                        className="text-sm text-blue-600 underline mt-4 hover:text-blue-800 transition-colors"
                      >
                        LinkedIn
                      </span>
                    </div>
                  </div>
                </div>
                {/* Summary */}
                <p className="text-lg mb-6 text-black dark:text-gray-300 text-justify">
                  <strong className="uppercase text-black">
                    Quick Summary ↬{" "}
                  </strong>
                  {blogDetail?.summary}
                </p>
                <hr className="my-8 border-gray-500 dark:border-gray-400" />
                {/* Detailed Blog Content */}
                {/* <div
                  className="mt-8 text-lg mb-6 text-black dark:text-gray-300 text-justify"
                  dangerouslySetInnerHTML={{ __html: blogDetail?.content }}
                ></div> */}
                {/* <BlogContent content={blogDetail?.content} /> */}
                
                <div
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: blogDetail?.content }}
                ></div>
                {/* Comments Section */}
                <div className="comments-section mt-8">
                  <h3 className="text-2xl font-semibold mb-4">Comments</h3>
                  {comments.length > 0 ? (
                    comments.map((comment, index) => (
                      <div
                        key={index}
                        className="p-4 mb-2 bg-gray-100 rounded-md"
                      >
                        <p className="text-black dark:text-white">
                          {comment.content}
                        </p>
                        <span className="text-sm text-gray-600">
                          {comment.author
                            ? `By: ${comment.author}`
                            : "By: Anonymous"}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p>No comments yet. Be the first to comment!</p>
                  )}
                  <form onSubmit={handleAddComment} className="mt-4">
                    <textarea
                      className="w-full p-2 border rounded"
                      placeholder="Add a comment..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="mt-2 p-2 bg-blue-600 text-white"
                    >
                      Add Comment
                    </button>
                  </form>
                </div>
              </div>
              <div className="hidden w-full md:block md:w-1/4">
                {/* Increased width */}
                <div className="flex flex-col items-start space-y-6 mt-8">
                  <div className="relative rounded-full overflow-hidden w-40 h-40 border-4 border-black shadow-lg transition-all duration-300 group">
                    <Image
                      src={blogDetail?.team.img} // Replace with the actual path to the avatar image
                      alt="Author's avatar"
                      fill
                      style={{ objectFit: "cover" }}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">About the Author</h3>
                    <p className="text-black dark:text-black-400 mt-2">
                      {blogDetail?.team.description
                        .split(" ")
                        .slice(0, 15)
                        .join(" ")}{" "}
                      ...{" "}
                      <Link
                        href={`/teams/${blogDetail?.team.slug}`}
                        className="text-blue-500"
                      >
                        More about {blogDetail?.team.name}
                      </Link>
                    </p>
                  </div>

                  {/* Newsletter Subscription */}
                  <div className="mt-6 md:w-full">
                    <h3 className="text-3xl font-bold">Email Newsletter</h3>
                    <form onSubmit={handleSubscribe} className="flex mt-2">
                      <input
                        type="email"
                        placeholder="Your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2 border-t border-b border-l border-gray-400 dark:bg-gray-800 dark:text-white focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="p-2 bg-blue-600 text-white hover:bg-blue-700"
                        disabled={isLoading}
                      >
                        {isLoading ? "Loading..." : "Subscribe"}{" "}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default BlogCategoryOrDetail;
