import { useRef, useLayoutEffect } from "react";
import { Link } from "react-router";
import gsap from "gsap";

const AnimatedButton = () => {
  const btnRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(btnRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    gsap.to(btnRef.current, {
      scale: 1.1,
      boxShadow: "0px 0px 25px rgba(168,85,247,0.7)",
      duration: 0.3,
    });
  };

  const handleLeave = () => {
    gsap.to(btnRef.current, {
      scale: 1,
      boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
      duration: 0.3,
    });
  };

  return (
    <Link
      ref={btnRef}
      to="/games"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold transition-all duration-300"
    >
      All Games
    </Link>
  );
};

export default AnimatedButton;