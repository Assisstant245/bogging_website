import React, { useEffect, useState } from "react";
import { FaCommentAlt, FaBookOpen, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";
import Layout from "@/components/Shared/Layout";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import axios from "axios";

const TeamMemberProfile = () => {
  const router = useRouter();
  const { slug } = router.query;

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamMemberWithArticles = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}getTeamMemberWithArticlesBySlug/${slug}`
        );
        setMember(response.data.member);
      } catch (error) {
        console.error("Error fetching team member data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchTeamMemberWithArticles();
    }
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!member) return <p>Team member not found.</p>;

  return (
    <Layout>
      <div className="relative p-8 md:p-8 bg-white shadow-lg py-16 mt-28 text-gray-800">
        <div className="container mx-auto lg:flex-row md:flex-col flex flex-col md:flex-row items-center md:items-start gap-x-10">
          <div className="flex-shrink-0 mt-6 relative rounded-full overflow-hidden border-4 border-[#DDD0C8] shadow-lg transition-all duration-300 hover:border-gray-900 group">
            <Image
              className="w-[150px] h-[150px] rounded-full object-cover shadow-xl transition-transform duration-500 hover:scale-105"
              src={member.profilePhoto || "/images/default-profile.jpg"}
              height={300}
              width={300}
              alt={member.name}
            />
          </div>

          <div className="flex-grow lg:text-left text-center md:text-left">
            <h3 className="text-blue-400 uppercase tracking-wider text-md mb-2">
              {member.role}
            </h3>
            <h2 className="text-black text-4xl font-bold mb-4 tracking-wide text-justify">
              {member.name}
            </h2>
            <p className="text-black text-lg leading-relaxed text-justify">
              {member.description}
            </p>
          </div>

          <div className="flex-shrink-0 text-center md:text-right">
            <h4 className="text-blue-400 uppercase md:mt-4 tracking-wider text-md mb-4">
              Find {member.name} Elsewhere:
            </h4>
            <ul className="flex space-x-8 items-center mx-12">
              {member.linkedin && (
                <li className="mt-4 md:mb-4">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
                  >
                    <FaLinkedin className="text-4xl" />
                  </a>
                </li>
              )}
              {member.email && (
                <li>
                  <a
                    href={`mailto:${member.email}`}
                    className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
                  >
                    <FaEnvelope className="text-4xl" />
                  </a>
                </li>
              )}
              {member.twitter && (
                <li>
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transform transition-transform duration-300 hover:scale-125 hover:text-black"
                  >
                    <FaTwitter className="text-4xl" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container mx-auto m-12">
        <div className="flex flex-wrap justify-center mt-28">
          {member.articles.map((article) => (
            <div
              key={article.title}
              className="w-full mb-4 sm:w-1/2 md:w-1/3 lg:w-1/4 p-4 flex flex-col bg-white shadow-lg rounded-lg transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mb-4 p-4">
                <Link
                  href={`/teams/${member.slug}`}
                  className="mb-5 text-2xl font-bold tracking-tight text-blue-400"
                >
                  {member.name}
                </Link>
                <Link href={`/blogs/${article.slug}`}>
                  <h1 className="mb-2 text-xl font-bold tracking-tight text-black">
                    {article.title}
                  </h1>
                </Link>
                <p className="mb-3 font-normal text-black">
                  {article.description.split(" ").slice(0, 15).join(" ")}
                </p>
                <Link
                  className="text-blue-400 font-bold text-lg"
                  href={`/blogs/${article.slug}`}
                >
                  Read More...
                </Link>
                <div className="flex flex-row justify-center items-center space-x-8 bg-white p-4 mt-8 hover:shadow-xl transition duration-300">
                  <div className="flex items-center space-x-2">
                    <FaBookOpen className="text-black" />
                    <span className="font-medium text-lg text-black">
                      {article.reading_time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaCommentAlt className="text-black" />
                    <span className="font-medium text-lg text-black">
                      0 comments
                    </span>
                  </div>
                </div>
                <hr className="mt-10 border-gray-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default TeamMemberProfile;
