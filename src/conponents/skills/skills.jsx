import React from "react";
import SkillsSet from "./skillsSet";

const Skills = () => {
  return (
    <section className="px-6 md:px-28 py-24 bg-linear-to-br from-gray-100  via-gray-200 to-gray-300 dark:bg-linear-to-br dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 dark:text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* skillset Title */}
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-4xl md:text-6xl font-extrabold text-yellow-500 tracking-tight">
            Skills
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto md:mx-0 rounded-full"></div>
        </div>
        {/* Skillset column */}
        <div className="pr-8 space-y-4">
          <SkillsSet skillName="HTML, CSS" level={"90%"} />
          <SkillsSet skillName="javaScript" level={"80%"} />
          <SkillsSet skillName="React" level={"85%"} />
          <SkillsSet skillName="Next" level={"72%"} />
          <SkillsSet skillName="C++" level={"70%"} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
