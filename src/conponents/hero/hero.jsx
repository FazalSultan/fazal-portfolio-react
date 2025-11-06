import React from "react";
import HeroImage from "../../assets/heroImage.png";

const Hero = () => {
  return (
    <section
      className="px-6 md:px-28 py-12 md:py-32 bg-linear-to-br from-gray-100 via-gray-200 to-gray-300 dark:bg-linear-to-br dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 
  dark:text-white
"
      id="home"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center ">
        {/* --- Left Content --- */}
        <div className="text-center md:text-left order-2 md:order-1 space-y-4">
          <p className="uppercase text-yellow-500 font-semibold tracking-wide">
            Hello 👋
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold !dark:text-gray-900 dark:text-white leading-tight">
            I'm <span className="text-yellow-500">Fazal Sultan Khan</span>
          </h1>
          <h2 className="italic text-2xl !dark:text-gray-900 dark:text-white">
            Freelance Web 🌐 & <br className="md:hidden" />
            Frontend Developer 💻
          </h2>
          <p className="!dark:text-gray-700 leading-relaxed max-w-xl mx-auto md:mx-0   dark:text-white">
            I'm Fazal Sultan, a passionate Frontend Developer with over 1 year
            of experience building dynamic and responsive web applications using{" "}
            <span className="font-semibold !dark:text-gray-900 dark:text-white ">
              Next.js, TypeScript, React
            </span>{" "}
            and{" "}
            <span className="font-semibold !dark:text-gray-900 dark:text-white">
              Firebase
            </span>
            . I focus on creating clean, efficient, and user-friendly
            interfaces.
          </p>
        </div>

        {/* --- Right Image --- */}
        <div className="order-1 md:order-2 flex justify-center">
          <img
            src={HeroImage}
            alt="Fazal Sultan smiling hero image"
            className="rounded-2xl shadow-lg w-72 sm:w-80 md:w-[420px] hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
