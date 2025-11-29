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

  const [email, setEmail] = useState("");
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
  const notifyError = (err) => toast.error(err);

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
      console.error("Error:", error.response?.data?.errors || error.message);

      if (error.response?.status === 422) {
        const errorMessages = error.response.data.errors;
        if (errorMessages?.email) {
          errorMessages.email.forEach((err) => notifyError(err));
        } else {
          notifyError("Validation failed. Please check your input.");
        }
      } else {
        notifyError(
          error.response?.statusText ||
            "An unexpected error occurred. Please try again."
        );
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

    if (blogDetail?.team?.twitter) {
      try {
        const urlParts = new URL(blogDetail.team.twitter);
        twitterHandle = urlParts.pathname.replace("/", "");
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

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      notifyError("Comment cannot be empty.");
      return;
    }

    const userName = localStorage.getItem("userName") || "Anonymous";

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}addComment/${blogDetail.id}`,
        { content: commentText, author: userName }
      );

      setComments([response.data.comment, ...comments]);
      setCommentText("");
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
      {/* Render content here */}
    </Layout>
  );
};

export default BlogCategoryOrDetail;