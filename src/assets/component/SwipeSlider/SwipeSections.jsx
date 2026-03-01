import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { Observer, ScrollTrigger } from "gsap/all";

import COD from "../../Photos/COD.jpg";
import Forza from "../../Photos/Forza.jpg";
import RE from "../../Photos/ResidentEvil.jpg";
import WhereWindsMeet from "../../Photos/WhereWIndsMeet.jpg";

gsap.registerPlugin(Observer, ScrollTrigger);

export default function SwipeSections() {
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);
  const outerRef = useRef([]);
  const innerRef = useRef([]);
  const bgRef = useRef([]);

  const observerRef = useRef(null);
  const currentIndex = useRef(0); // ✅ Start at 0 (first slide)
  const animating = useRef(false);

  const slides = [
    { image: COD, title: "Call of Duty" },
    { image: Forza, title: "Forza Horizon" },
    { image: RE, title: "Resident Evil" },
    { image: WhereWindsMeet, title: "Where Winds Meet" },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const wrap = gsap.utils.wrap(0, slides.length);

      // Prepare slides except first one
      sectionsRef.current.forEach((section, i) => {
        if (i !== 0) {
          gsap.set(section, { autoAlpha: 0 });
        } else {
          gsap.set(section, { autoAlpha: 1 });
        }
      });

      gsap.set(outerRef.current, { yPercent: 100 });
      gsap.set(innerRef.current, { yPercent: -100 });

      // Make first slide positioned correctly
      gsap.set(outerRef.current[0], { yPercent: 0 });
      gsap.set(innerRef.current[0], { yPercent: 0 });

      function gotoSection(index, direction) {
        index = wrap(index);
        animating.current = true;

        const fromTop = direction === -1;
        const dFactor = fromTop ? -1 : 1;

        const tl = gsap.timeline({
          defaults: { duration: 1, ease: "power2.inOut" },
          onComplete: () => (animating.current = false),
        });

        if (currentIndex.current !== index) {
          gsap.set(sectionsRef.current[currentIndex.current], { zIndex: 0 });

          tl.to(bgRef.current[currentIndex.current], {
            yPercent: -15 * dFactor,
          }).set(sectionsRef.current[currentIndex.current], {
            autoAlpha: 0,
          });
        }

        gsap.set(sectionsRef.current[index], {
          autoAlpha: 1,
          zIndex: 1,
        });

        tl.fromTo(
          [outerRef.current[index], innerRef.current[index]],
          {
            yPercent: (i) => (i ? -100 * dFactor : 100 * dFactor),
          },
          { yPercent: 0 },
          0
        )
          .fromTo(
            bgRef.current[index],
            { yPercent: 15 * dFactor },
            { yPercent: 0 },
            0
          )
          .fromTo(
            sectionsRef.current[index].querySelector("h2"),
            { autoAlpha: 0, y: 100 * dFactor },
            { autoAlpha: 1, y: 0, duration: 0.8 },
            0.3
          );

        currentIndex.current = index;
      }

      // OBSERVER
      observerRef.current = Observer.create({
        type: "wheel,touch,pointer",
        wheelSpeed: -1,
        tolerance: 10,
        preventDefault: true,

        onDown: () => {
          if (animating.current) return;
          if (currentIndex.current === 0) return;

          gotoSection(currentIndex.current - 1, -1);
        },

        onUp: () => {
          if (animating.current) return;

          if (currentIndex.current === slides.length - 1) {
            observerRef.current.disable();
            return;
          }

          gotoSection(currentIndex.current + 1, 1);
        },
      });

      // Re-enable when scrolling back to top
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        onEnterBack: () => {
          observerRef.current.enable();
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SLIDER */}
      <div ref={containerRef} className="relative h-screen w-full">
        {slides.map((slide, i) => (
          <section
            key={i}
            ref={(el) => (sectionsRef.current[i] = el)}
            className="absolute inset-0"
          >
            <div
              ref={(el) => (outerRef.current[i] = el)}
              className="h-full w-full overflow-hidden"
            >
              <div
                ref={(el) => (innerRef.current[i] = el)}
                className="h-full w-full overflow-hidden"
              >
                <div
                  ref={(el) => (bgRef.current[i] = el)}
                  className="absolute inset-0 bg-cover bg-center flex items-center justify-center"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                  }}
                >
                  <div className="absolute inset-0 bg-black/40" />
                  <h2 className="relative text-white text-6xl font-bold z-10">
                    {slide.title}
                  </h2>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* NORMAL WEBSITE CONTENT */}
      <div className="mt-[100px] flex items-center justify-center">
        <h1 className="text-5xl font-bold h-[100px] bg-gradient-to-r from-purple-500 via-pink-400 to-indigo-500 bg-clip-text text-transparent">
          Top Games
        </h1>
      </div>
    </>
  );
}