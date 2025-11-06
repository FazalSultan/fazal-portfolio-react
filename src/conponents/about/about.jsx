const About = () => {
  return (
    <section className="px-6 md:px-28 py-24 bg-linear-to-br from-gray-100  via-gray-200 to-gray-300 dark:bg-linear-to-br dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 dark:text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* --- Left Title Section --- */}
        <div className="text-center md:text-left space-y-4">
          <h2
            className="text-4xl md:text-6xl font-extrabold text-yellow-500 tracking-tight"
            id="about"
          >
            About Me
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto md:mx-0 rounded-full"></div>
          <p className="text-lg text-gray-600 dark:text-white font-medium italic">
            A quick glimpse into who I am and what drives me as a developer.
          </p>
        </div>

        {/* --- Right Content Section --- */}
        <div className="space-y-5 leading-relaxed text-center md:text-left font-medium">
          <p>
            I'm{" "}
            <span className="font-semibold text-yellow-500">Fazal Sultan</span>,
            a passionate{" "}
            <span className="text-yellow-500 font-semibold">
              Frontend Developer
            </span>{" "}
            dedicated to transforming creative ideas into visually stunning,
            high-performing web experiences. With over a year of hands-on
            experience, I specialize in building dynamic, responsive, and
            user-focused interfaces using{" "}
            <strong>Next.js, React, TypeScript</strong>, and{" "}
            <strong>Firebase</strong>.
          </p>

          <p>
            I believe that great design lives at the intersection of clarity and
            creativity. I take pride in writing clean, maintainable code and
            crafting smooth user experiences that engage and inspire. Every
            project I take on reflects my curiosity, precision, and passion for
            innovation.
          </p>

          <p className="font-medium text-gray-700 dark:text-white ">
            My rule of thumb is to blend{" "}
            <span className="text-yellow-500">clarity, elegance,</span>
            and <span className="text-yellow-500">innovation</span> in every
            line of code I write. 🚀
          </p>

          {/* --- Buttons --- */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
            <a
              href="https://github.com/FazalSultan"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:bg-yellow-600 hover:shadow-lg transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="/Fazal-Sultan-FrontendDeveloper.pdf"
              download="Fazal-Sultan-Frontend-Developer.pdf"
              className="border-2 border-yellow-500 text-yellow-600 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 hover:text-white transition-all duration-300"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
