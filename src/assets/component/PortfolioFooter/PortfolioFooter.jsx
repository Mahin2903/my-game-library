import React from "react";
import profileImg from '../../Photos/Mahin.jpeg' 

const PortfolioFooter = () => {
  return (
    <footer className="bg-gradient-to-br from-black via-neutral-900 to-black text-white border-t border-purple-500/20">

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10 items-center">

        {/* ===== Profile Section ===== */}
        <div className="flex items-center gap-6">
          <img
            src={profileImg}
            alt="Mahin"
            className="w-24 h-24 rounded-full object-cover border-2 border-purple-500 shadow-lg hover:scale-105 transition duration-300"
          />

          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Mubashshir Mahin
            </h2>
            <p className="text-gray-400 text-sm">
              MERN Stack Developer | Frontend Enthusiast
            </p>
          </div>
        </div>

        {/* ===== Quick Links ===== */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-purple-400">
            Connect With Me
          </h3>

          <div className="flex flex-col gap-3 text-gray-300 text-sm">

            <a
              href="https://github.com/Mahin2903"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition duration-300"
            >
              🔗 GitHub: Mahin2903
            </a>

            <a
              href="https://www.linkedin.com/in/mubashshir-khan-mahin-944380365?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition duration-300"
            >
              🔗 LinkedIn: mubashshir-khan-mahin
            </a>

            <p className="text-gray-400">
              💻 Username: <span className="text-purple-400">mubashshirmahin01</span>
            </p>

          </div>
        </div>

        {/* ===== Brand Section ===== */}
        <div className="text-center md:text-right space-y-3">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Mland
          </h2>

          <p className="text-gray-400 text-sm">
            Building Modern Web Experiences with Performance & Design.
          </p>

          <p className="text-gray-500 text-xs mt-4">
            © {new Date().getFullYear()} Mubashshir Mahin. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default PortfolioFooter;