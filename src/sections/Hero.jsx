import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1, .hero-copy, .hero-availability",
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.16, duration: 0.9, ease: "power2.out" }
    );
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-availability hero-badge">
              <span className="inline-block size-2 rounded-full bg-emerald-400 mr-2" />
              OPEN TO WORK · SOFTWARE ENGINEERING
            </div>

            <div className="hero-text">
              <h1>Hey, I’m Vipul.</h1>
              <h1> I build software</h1>
              <h1>that gets things done.</h1>
            </div>

            <p className="hero-copy text-white-50 md:text-xl relative z-10 max-w-2xl">
              Backend-focused developer who enjoys Python, APIs, databases,
              Linux, and understanding systems from the inside out. I turn
              complicated workflows into dependable software.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button
                text="Explore my work"
                className="md:w-80 md:h-16 w-60 h-12"
                id="counter"
              />
              <a
                href="https://github.com/vipulkmr02"
                target="_blank"
                rel="noreferrer"
                className="text-white-50 hover:text-white underline underline-offset-4"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </header>

        <figure>
          <div className="hero-3d-layout">
            <HeroExperience />
          </div>
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
