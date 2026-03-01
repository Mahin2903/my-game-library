import React from "react";
import logoImg from "../../../Photos/Untitled.png";
import { Link } from "react-router";

const GamesDetailsCard = ({ game }) => {
  if (!game) return null;

  const {
    title,
    coverPhoto,
    category,
    downloadLink,
    description,
    ratings,
    developer,
    releaseYear,
    platforms,
    multiplayer,
    engine,
    priceType,
    systemRequirements,
  } = game;

  return (
    <div className="bg-neutral min-h-screen text-white">
      {/* ================= NAVBAR ================= */}
      <Link to="/">
      <div className="navbar sticky top-0 z-50 backdrop-blur-lg bg-black/40 border-b border-purple-500/20 px-6">
        <div className="flex items-center gap-4">
          <img
            className="w-[55px] h-[55px] hover:scale-110 transition duration-300"
            src={logoImg}
            alt="logo"
          />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Mland
          </h1>
        </div>
      </div>
      </Link>

      {/* ================= MAIN SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT IMAGE */}
        <div className="overflow-hidden rounded-2xl shadow-2xl hover:scale-105 transition duration-500">
          <img
            src={coverPhoto}
            alt={title}
            className="w-full object-cover rounded-2xl"
          />
        </div>

        {/* RIGHT DETAILS */}
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            {title}
          </h2>

          <p className="text-gray-400 leading-relaxed">{description}</p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-purple-400 font-semibold">Developer:</span>{" "}
              {developer}
            </div>

            <div>
              <span className="text-purple-400 font-semibold">Release:</span>{" "}
              {releaseYear}
            </div>

            <div>
              <span className="text-purple-400 font-semibold">Category:</span>{" "}
              {category}
            </div>

            <div>
              <span className="text-purple-400 font-semibold">Engine:</span>{" "}
              {engine}
            </div>

            <div>
              <span className="text-purple-400 font-semibold">Platforms:</span>{" "}
              {platforms?.join(", ")}
            </div>

            <div>
              <span className="text-purple-400 font-semibold">
                Multiplayer:
              </span>{" "}
              <span
                className={`px-2 py-1 rounded text-xs ${
                  multiplayer
                    ? "bg-green-600/30 text-green-400"
                    : "bg-red-600/30 text-red-400"
                }`}
              >
                {multiplayer ? "Yes" : "No"}
              </span>
            </div>

            <div>
              <span className="text-purple-400 font-semibold">Ratings:</span> ⭐{" "}
              {ratings}
            </div>

            <div>
              <span className="text-purple-400 font-semibold">Price:</span>{" "}
              {priceType}
            </div>
          </div>

          {/* DOWNLOAD BUTTON */}
          <a
            href={downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105 hover:shadow-lg transition duration-300 font-semibold"
          >
            Download Now
          </a>
        </div>
      </div>

      {/* ================= SYSTEM REQUIREMENTS ================= */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          System Requirements
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Minimum */}
          <div
            className="bg-gradient-to-br from-purple-900/30 to-black/40 
                          backdrop-blur-xl border border-purple-500/20 
                          rounded-2xl p-8 shadow-2xl 
                          hover:scale-[1.03] transition duration-500"
          >
            <h3 className="text-xl font-semibold mb-6 text-purple-400">
              Minimum Requirements
            </h3>

            <div className="space-y-4 text-sm text-gray-300">
              <p>
                <span className="text-white font-semibold">OS:</span>{" "}
                {systemRequirements?.minimum?.os}
              </p>
              <p>
                <span className="text-white font-semibold">Processor:</span>{" "}
                {systemRequirements?.minimum?.processor}
              </p>
              <p>
                <span className="text-white font-semibold">Memory:</span>{" "}
                {systemRequirements?.minimum?.memory}
              </p>
              <p>
                <span className="text-white font-semibold">Graphics:</span>{" "}
                {systemRequirements?.minimum?.graphics}
              </p>
              <p>
                <span className="text-white font-semibold">Storage:</span>{" "}
                {systemRequirements?.minimum?.storage}
              </p>
            </div>
          </div>

          {/* Recommended */}
          <div
            className="bg-gradient-to-br from-pink-900/30 to-black/40 
                          backdrop-blur-xl border border-pink-500/20 
                          rounded-2xl p-8 shadow-2xl 
                          hover:scale-[1.03] transition duration-500"
          >
            <h3 className="text-xl font-semibold mb-6 text-pink-400">
              Recommended Requirements
            </h3>

            <div className="space-y-4 text-sm text-gray-300">
              <p>
                <span className="text-white font-semibold">OS:</span>{" "}
                {systemRequirements?.recommended?.os}
              </p>
              <p>
                <span className="text-white font-semibold">Processor:</span>{" "}
                {systemRequirements?.recommended?.processor}
              </p>
              <p>
                <span className="text-white font-semibold">Memory:</span>{" "}
                {systemRequirements?.recommended?.memory}
              </p>
              <p>
                <span className="text-white font-semibold">Graphics:</span>{" "}
                {systemRequirements?.recommended?.graphics}
              </p>
              <p>
                <span className="text-white font-semibold">Storage:</span>{" "}
                {systemRequirements?.recommended?.storage}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className=" flex justify-center pb-6">
        <Link
          className="inline-block mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105 hover:shadow-lg transition duration-300 font-semibold"
          to="/games"
        >
          Go back
        </Link>
      </div>
    </div>
  );
};

export default GamesDetailsCard;
