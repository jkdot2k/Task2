import React from "react";
import { assets } from "../assets/assets"; // adjust path

const PowerhouseSection = () => {
  return (
    <div
      className="px-4 sm:px-6 md:px-10 lg:px-20 py-10 md:py-16"
      style={{ background: "#EAEFFA" }}
    >
      {/* Heading */}
      <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-6 text-start">
        Join Thousands of Professionals Using LeadCRM
      </h2>

      {/* Hero Section with Background */}
      <section className="relative rounded-xl overflow-hidden">
        {/* Background Image */}
        <img
          src={assets.PW}
          alt="Powerhouse"
          className="w-full h-auto object-cover"
        />

        {/* Content aligned top of image */}
        <div className="absolute top-4 sm:top-6 md:top-8 left-0 w-full px-3 sm:px-6 md:px-8">
          <h1 className="text-base sm:text-lg md:text-3xl font-semibold text-white text-center leading-snug">
            Your LinkedIn Powerhouse for Smarter Lead Management
          </h1>
        </div>
      </section>

      {/* Button */}
      <div className="mt-8 sm:mt-10 flex justify-center">
        <button className="bg-green-500 hover:bg-green-600 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-md font-semibold shadow-lg text-sm sm:text-base md:text-lg">
          Get Started Today →
        </button>
      </div>
    </div>
  );
};

export default PowerhouseSection;
