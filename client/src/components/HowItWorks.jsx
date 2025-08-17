import React from "react";
import { assets } from "../assets/assets";

const HowItWorks = () => {
  return (
    <div
      className="relative bg-gray-50 py-20 px-4 min-h-screen flex flex-col justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${assets.HWBG})` }} 
    >
      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800">
          How it Works
        </h2>
        <p className="mb-8 text-gray-600 text-base md:text-lg">
          From setup to success in{" "}
          <span className="font-semibold">4 simple steps</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl shadow-md flex flex-col items-center p-6">
            <div className="text-blue-500 text-5xl font-bold mb-2">1</div>
            <h3 className="text-lg font-semibold mb-2 text-gray-700">
              Install the Extension
            </h3>
            <p className="text-gray-500 mb-3">
              Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and
              seamless.
            </p>
            <div className="flex items-center gap-4 mt-3">
              <img src={assets.HW1} alt="" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl shadow-md flex flex-col items-center p-6">
            <div className="text-blue-500 text-5xl font-bold mb-2">2</div>
            <h3 className="text-lg font-semibold mb-2 text-gray-700">
              Browse LinkedIn
            </h3>
            <p className="text-gray-500 mb-3">
              Use LinkedIn normally, our extension auto-captures data and
              reveals CRM contacts instantly.
            </p>
            <div className="flex items-center gap-4 mt-3">
              <img src={assets.HW2} alt="" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl shadow-md flex flex-col items-center p-6">
            <div className="text-blue-500 text-5xl font-bold mb-2">3</div>
            <h3 className="text-lg font-semibold mb-2 text-gray-700">
              Get Enriched Data
            </h3>
            <p className="text-gray-500 mb-3">
              Enrich profiles with verified emails, phones, and company data
              with 95%+ accuracy guaranteed.
            </p>
            <div className="flex items-center gap-4 mt-3">
              <img src={assets.HW3} alt="" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl shadow-md flex flex-col items-center p-6">
            <div className="text-blue-500 text-5xl font-bold mb-2">4</div>
            <h3 className="text-lg font-semibold mb-2 text-gray-700">
              Sync to CRM Instantly
            </h3>
            <p className="text-gray-500 mb-3">
              Prospect data syncs to your CRM instantly with history, tracking,
              and AI powered insights for better follow ups.
            </p>
            <div className="flex items-center gap-4 mt-3">
              <img src={assets.HW4} alt="" />
            </div>
          </div>
        </div>
      </div>

      <button className="relative mt-10 mx-auto bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow transition">
        Try LeadCRM Now →
      </button>
    </div>
  );
};

export default HowItWorks;
