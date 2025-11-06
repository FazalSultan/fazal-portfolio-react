import React from "react";
import { services } from "../../constants/contant";

const Services = () => {
  return (
    <section
      className="px-6 md:px-28 py-24 bg-linear-to-br from-gray-100  via-gray-200 to-gray-300 dark:bg-linear-to-br dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 dark:text-white"
      id="services"
    >
      <div className="space-y-2 text-center max-w-2xl mx-auto mb-12">
        <div className="py-2 text-4xl md:text-6xl font-extrabold text-yellow-500 tracking-tight">
          Services
        </div>
        <div className="text-center text-gray-600 dark:text-white text-[18px] font-medium">
          I offer modern, responsive, and high-performing web solutions that
          bring your ideas to life. From crafting sleek user interfaces to
          optimizing performance, I ensure every project delivers a seamless
          user experience.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2  gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="relative h-72 rounded-xl overflow-hidden shadow-lg group hover:scale-105 transition-transform duration-300 "
            style={{
              backgroundImage: `url(${service.imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50  group-hover:bg-opacity-10 transition-all duration-100"></div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white z-10">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-[18px] text-gray-200">{service.Description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
