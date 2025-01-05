import { useEffect, useState } from 'react';
import 'animate.css/animate.min.css'; 

export default function ModernHeroSection() {
  const fullText = "Welcome to ITSizzle – simplifying technology's future. Explore the latest in IT, AI, Cloud Computing, and Blockchain!";
  const [displayText, setDisplayText] = useState(''); 
  const typingSpeed = 45; 
  const pauseDuration = 4000; 

  useEffect(() => {
    let index = 0;
    let typeInterval;
    const typeText = () => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setDisplayText('');
          index = 0;
          startTyping();
        }, pauseDuration);
      }
    };

    const startTyping = () => {
      typeInterval = setInterval(typeText, typingSpeed);
    };

    setTimeout(() => {
      startTyping();
    }, 200);

    return () => clearInterval(typeInterval);
  }, [fullText]);

  return (
    <div className="relative w-full h-screen bg-gray-900">
      {/* Background video */}
      <div className="absolute inset-0 flex justify-center items-center">
        <video
          src="/images/video.mp4" 
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col justify-center items-start w-full h-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 text-white">
        <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl italic font-bold leading-tight mb-6 text-center md:text-left">
          {displayText}
        </h1>
      </div>
    </div>
  );
}
