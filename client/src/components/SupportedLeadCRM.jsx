import React from "react";
import { assets } from "../assets/assets";

const SupportedLeadCRM = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10 py-10">
      {/* Content */}
      <div className="relative max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Our Supported LeadCRM
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-10 max-w-3xl mx-auto px-2">
          LeadCRM provides Native integrations with popular CRM tools to make
          the most out of your LinkedIn prospecting. We don’t want you to miss
          any revenue opportunity on the internet!
        </p>
      </div>

      {/* Background Section */}
      <section className="relative w-full bg-white mt-20 sm:mt-28 md:mt-32 py-12 sm:py-16 md:py-24">
        <div className="absolute inset-0 flex justify-center items-center">
          <img
            src={assets.Support}
            alt="LeadCRM Supported"
            className="w-[140%] sm:w-[120%] md:w-[100%] lg:w-[90%] object-contain"
          />
        </div>
      </section>

      {/* Button */}
      <div className="mt-32 sm:mt-36 md:mt-40 flex justify-center">
        <button className="bg-green-500 hover:bg-green-600 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-md font-semibold shadow-lg text-sm sm:text-base md:text-lg">
          Let’s Integrate your CRM Now!
        </button>
      </div>
    </div>
  );
};

export default SupportedLeadCRM;
