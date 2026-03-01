// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import GTA from "../../Photos/GTA6-Game-Characters-PNG.png";
const NewsletterSection = () => {
  return (
    <section className="relative overflow-hidden py-28 bg-gray-600">
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <div className="text-white">
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold leading-tight text-base-primary"
          >
            Level Up Your Gaming with{" "}
            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent font-semibold">
              Mland Updates
            </span>{" "}
          </motion.h2>

          <p className="mt-6 text-lg text-white/90">
            Get exclusive game releases, special discounts, and premium offers
            delivered straight to your inbox.
          </p>

          {/* Email Input */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 ">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 text-white py-4 border border-cyan-200 rounded-xl w-full text-gray-900 focus:outline-none"
            />
            <button className="px-8 py-4 rounded-xl bg-cyan-200 text-black font-semibold hover:scale-105 transition-all duration-300 shadow-xl">
              Subscribe
            </button>
          </div>

          {/* Trusted Users Badge */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              <img
                className="w-10 h-10 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt=""
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt=""
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/men/76.jpg"
                alt=""
              />
            </div>

            <div>
              <h4 className="font-semibold text-lg">50K+ Gamers</h4>
              <p className="text-sm text-white/80">Trusted Mland Worldwide</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Image Grid */}
        <div className="relative hidden md:block">
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            src={GTA}
            alt="Gaming"
            className="rounded-3xl w-[820px] h-[420px] shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
