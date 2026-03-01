import React from "react";
import LightPillar from "../LightPillar/LightPillar";
import hero from "../../Photos/Untitled (1).png";
import ShinyText from "../ShinyText/ShinyText";
import { Link } from "react-router";

const HomeLayout = () => {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <LightPillar
          topColor="#5227FF"
          bottomColor="#FF9FFC"
          intensity={1}
          rotationSpeed={1}
          glowAmount={0.002}
          pillarWidth={3}
          pillarHeight={0.4}
          noiseIntensity={0.5}
          pillarRotation={25}
          interactive={false}
          mixBlendMode="screen"
          quality="normal"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center justify-between min-h-screen">
        <div className="max-w-xl text-center lg:text-left space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            <ShinyText
              text="Welcome to "
              speed={2}
              delay={0}
              color="#b5b5b5"
              shineColor="#ffffff"
              spread={120}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
              disabled={false}
            />
            <span className="bg-gradient-to-r from-purple-500 via-pink-400 to-indigo-500 bg-clip-text text-transparent">
               Mland
            </span>
          </h1>

          <p className="text-gray-300 text-base sm:text-lg">
            Dive into a universe of epic battles, immersive adventures, and
            legendary gameplay. Explore a gaming library where every title tells
            a story.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105 transition-all duration-300 shadow-lg">
              <Link to="library">Explore Library</Link>
            </button>

            <button className="px-6 py-3 rounded-xl border border-purple-500 hover:bg-purple-600 transition-all duration-300">
              <Link to="games">View Collection</Link>
            </button>
          </div>
        </div>

        <div className="mb-10 lg:mb-0">
          <img
            src={hero}
            alt="Gaming Hero"
            className="w-[300px] sm:w-[400px] lg:w-[550px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeLayout;
