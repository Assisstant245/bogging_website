import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from "react-icons/fa";

export default function TeamRoundCards() {
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}getTeam`
        );
        const teamData = response.data.teams;

        const formattedTeam = teamData.map((member) => ({
          id: member.id,
          name: member.name,
          slug: member.slug,
          role: member.specialization,
          imageUrl: member.img,
          description: member.description,
          linkedin: member.linkedin,
          twitter: member.twitter,
          website: member.website,
          instagram: member.instagram,
        }));

        setTeamMembers(formattedTeam);
      } catch (error) {
        console.error("Error fetching team data:", error);
      }
    };

    fetchTeam();
  }, []);

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center mb-10 text-black">
        Meet Our Team
      </h2>
      <div className="flex flex-col lg:flex-row lg:flex-wrap lg:justify-center gap-8 w-full sm:w-[90%] mx-auto mt-16 mb-16">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl lg:w-[30%]"
          >
            <div className="overflow-hidden rounded-full mb-4 transition-transform duration-300 transform hover:scale-110">
              <Image
                src={member.imageUrl}
                alt={member.name}
                width={300}
                height={300}
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black transition-colors duration-300 hover:text-black">
              {member.name}
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-2">
              {member.role}
            </p>
            <p className="text-sm sm:text-base text-gray-600 text-center mb-4 text-justify">
              {member.description.split(" ").slice(0, 15).join(" ")}
              <Link href={`/teams/${member.slug}`} className="text-blue-500">
                {" "}
                Read More ...
              </Link>
            </p>

            <div className="mt-4 flex space-x-4">
              {member.linkedin && (
                <Link
                  href={member.linkedin}
                  className="text-black hover:text-black transform transition-transform duration-300 hover:scale-110"
                >
                  <FaLinkedin className="text-2xl" />
                </Link>
              )}
              {member.instagram && (
                <Link
                  href={member.instagram}
                  className="text-black hover:text-black transform transition-transform duration-300 hover:scale-110"
                >
                  <FaInstagram  className="text-2xl" />
                </Link>
              )}
              {member.twitter && (
                <Link
                  href={member.twitter}
                  className="text-black hover:text-black transform transition-transform duration-300 hover:scale-110"
                >
                  <FaTwitter className="text-2xl" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
