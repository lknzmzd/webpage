
import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ProjectIntro = ({
  category,
  title,
  subtitle,
  description,
  image,
  status,
  imagePosition = "center",
}) => {
  const containerRef = useRef(null);
  const imageSectionRef = useRef(null);
  const imageFrameRef = useRef(null);
  const introRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Opening text animation
        gsap.fromTo(
          introRef.current.children,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
          }
        );

        // Scroll-driven image expansion
        gsap.fromTo(
          imageFrameRef.current,
          {
            clipPath:
              "inset(12% 30% 12% 30% round 24px)",
          },
          {
            clipPath:
              "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: imageSectionRef.current,
              start: "top top",
              end: "+=100%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-black text-white"
    >
      {/* ====================================== */}
      {/* 01 — FULL-SCREEN PROJECT INTRODUCTION  */}
      {/* ====================================== */}

      <div
        className="relative flex min-h-[100svh]
        flex-col items-center justify-center
        px-6 pb-20 pt-24 text-center"
      >
        <div
          ref={introRef}
          className="mx-auto flex max-w-6xl
          flex-col items-center"
        >
          <Link
            to="/projects"
            className="mb-12 text-xs uppercase
            tracking-wider text-white/40
            transition hover:text-[#d4ff00]"
          >
            ← Back to Projects
          </Link>

          <p
            className="mb-7 text-xs font-medium
            uppercase tracking-[0.3em]
            text-[#d4ff00]"
          >
            LKNZMZD LAB / {category}
          </p>

          <h1
            className="font-zentry font-black
            uppercase leading-[0.85]
            tracking-tight"
            style={{
              fontSize: "clamp(4rem, 9vw, 10rem)",
            }}
          >
            {title}
            <span className="text-[#d4ff00]">.</span>
          </h1>

          <p
            className="mt-8 text-lg
            text-white/60 md:text-2xl"
          >
            {subtitle}
          </p>

          {status && (
            <div
              className="mt-6 inline-flex items-center
              gap-2 rounded-full border border-white/10
              bg-white/[0.05] px-4 py-2"
            >
              <span
                className="size-1.5 rounded-full
                bg-[#d4ff00]"
              />

              <span
                className="text-[10px] font-medium
                uppercase tracking-wider
                text-[#d4ff00]"
              >
                {status}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ====================================== */}
      {/* 02 — CINEMATIC IMAGE EXPANSION         */}
      {/* ====================================== */}

      <div
        ref={imageSectionRef}
        className="relative h-[100svh] w-full
        overflow-hidden bg-black"
      >
        <div
          ref={imageFrameRef}
          className="absolute inset-0
          overflow-hidden"
        >
          <img
            src={image}
            alt={`${title} project`}
            className="h-full w-full object-cover"
            style={{
              objectPosition: imagePosition,
            }}
          />
        </div>
      </div>

      {/* ====================================== */}
      {/* 03 — PROJECT DESCRIPTION               */}
      {/* ====================================== */}

      <div
        className="flex flex-col items-center
        justify-center px-6 py-24
        text-center md:py-32"
      >
        <p
          className="text-[10px] font-medium
          uppercase tracking-[0.3em]
          text-[#d4ff00]"
        >
          Independent Engineering & Digital Systems
        </p>

        <p
          className="mt-6 max-w-3xl text-lg
          leading-relaxed text-white/60
          md:text-xl"
        >
          {description}
        </p>

        <div
          className="mt-12 h-16 w-px
          bg-gradient-to-b
          from-[#d4ff00]/60 to-transparent"
        />

        <p
          className="mt-5 text-[10px] uppercase
          tracking-[0.3em] text-white/35"
        >
          Explore the Project
        </p>
      </div>
    </section>
  );
};

export default ProjectIntro;
