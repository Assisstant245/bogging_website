import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";

export default function ImageSlider() {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const scrollSpeed = 1; // Speed of the scroll
  const [categories, setCategories] = useState([]);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}getCategories`
        );
        const fetchedCategories = response.data.categories;

        const formattedCategories = fetchedCategories.map((category) => ({
          id: category.id,
          title: category.name.toUpperCase(),
          subtitle: category.description,
          imageUrl: category.img,
          link: `/blogs/${category.slug}`,
        }));

        setCategories(formattedCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Auto-scrolling effect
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
    <div className="container mx-auto py-12 px-4 md:px-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-[#323232] mb-10">
        Blog Categories
      </h1>
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        ref={containerRef}
      >
        <div
          className="flex space-x-6 md:space-x-8"
          style={{ width: "200%" }} // Ensures smooth looping with doubled content
        >
          {categories.concat(categories).map((category, index) => (
            <Link
              href={category.link}
              key={index}
              className="group relative flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-[400px] h-64 sm:h-72 md:h-80 lg:h-[320px] rounded-lg overflow-hidden border border-gray-300"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={category.imageUrl}
                  alt={category.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Transparent Overlay with Title and Subtitle */}
              <div className="absolute inset-0 bg-beige bg-opacity-70 flex flex-col justify-center items-center p-4 sm:p-6 transition-opacity duration-300 group-hover:bg-opacity-60">
                <div className="text-center bg-white bg-opacity-30 p-2 sm:p-3 rounded-lg shadow-lg">
                  <h3 className="text-[#323232] text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 underline hover:text-blue-700 transition-colors duration-200">
                    {category.title}
                  </h3>
                  <hr className="w-16 sm:w-20 md:w-24 border-t-2 border-gray-300 mb-2 sm:mb-4" />
                  <p className="text-[#323232] text-sm sm:text-base p-[5px] w-[150px] sm:w-[200px]">
                    {category.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
