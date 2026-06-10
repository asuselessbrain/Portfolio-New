"use client";

import { useEffect, useState } from "react";

export default function TypingText() {
  const words = [
    "Full-Stack Developer.",
    "Next.js Specialist.",
    "WordPress Expert."
  ];

  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const word = words[currentWordIdx];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(word.substring(0, currentText.length + 1));
        setTypingSpeed(100); // normal typing speed

        if (currentText === word) {
          // Pause before deleting
          setIsDeleting(false);
          setTypingSpeed(2000); // Wait 2s
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(word.substring(0, currentText.length - 1));
        setTypingSpeed(50); // faster delete speed

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
          setTypingSpeed(500); // brief pause before next word
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx, typingSpeed]);

  return (
    <div className="font-mono text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 min-h-[3rem] sm:min-h-[4rem] flex items-center">
      <span className="text-cyber-cyan font-bold mr-2">&gt;_</span>
      <span>Hi, I'm Arfan Ahmed, a </span>
      <span className="text-matrix-green ml-2 font-bold border-r-2 border-matrix-green animate-pulse pr-1">
        {currentText}
      </span>
    </div>
  );
}
