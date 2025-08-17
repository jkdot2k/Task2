import React from "react";
import { assets } from "../assets/assets";

const SalesSolutions = () => {
  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Complete LinkedIn Sales Solutions
        </h2>
        <p className="text-gray-600 text-sm md:text-base mt-3">
          Everything you need for professional LinkedIn prospecting
        </p>

        {/* Tabs Section (Now column on mobile, row on larger screens) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-8 border-b border-gray-200 pb-6">
          <button className="flex items-center gap-2 text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">
            <img src={assets.SS1} alt="" className="w-5 h-5" />
            CRM Data Enrichment
          </button>
          <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
            <img src={assets.SS2} alt="" className="w-5 h-5" />
            CRM Data Sync
          </button>
          <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
            <img src={assets.SS3} alt="" className="w-5 h-5" />
            Bulk Export & Enrichment
          </button>
          <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
            <img src={assets.SS4} alt="" className="w-5 h-5" />
            AI Productivity
          </button>
        </div>

        {/* Subtitle */}
        <p className="mt-6 text-gray-700 text-sm md:text-base text-left md:text-start">
          It’s hard to find the accurate contact data for every prospect by{" "}
          <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs">
            Incomplete Data
          </span>
        </p>

        {/* Content Section */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Card */}
          <div className="bg-gray-100 rounded-xl shadow-md p-6">
            <p className="text-left">Here is how LeadCRM tackles that situation.</p>
            <h3 className="text-green-600 font-semibold text-sm mb-4 text-left">
              Try LeadCRM Data Enrichment
            </h3>
            <div className="flex flex-col">
              <img
                src={assets.G1}
                alt="Lead Data Enrichment 1"
                className="rounded-lg w-full"
              />
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-gray-100 rounded-xl shadow-md p-6">
            <h3 className="text-sm mb-4 text-left">
              If it does not work for you, try our{" "}
              <span className="text-green-700">
                Advanced Waterfall Enrichment
              </span>
            </h3>
            <img
              src={assets.G3}
              alt="Advanced Waterfall Enrichment"
              className="rounded-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SalesSolutions;
