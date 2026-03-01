// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import ShinyText from "../ShinyText/ShinyText";

const WhyChooseMland = () => {
  const features = [
    {
      title: "50K+ Gamers Trust Mland",
      description:
        "Join thousands of gamers who trust Mland for secure and premium game downloads.",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Fast & Secure Downloads",
      description:
        "Experience lightning-fast download speeds powered by optimized global servers.",
      image:
        "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Affordable Pricing",
      description:
        "Premium games at competitive prices with flexible plans for every gamer.",
      image:
        "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-24 ">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-16">
          <ShinyText
            text="Why Choose Mland?
"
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
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl overflow-hidden shadow-xl group"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${feature.image})` }}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />

              {/* Content */}
              <div className="relative p-8 text-left flex flex-col justify-end h-80">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMland;
