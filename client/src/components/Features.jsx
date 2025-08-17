import React from "react";
import { assets } from "../assets/assets";

const Features = () => {
  return (
    <section className="mt-20 px-6">
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-8 justify-center items-center">
        
        {/* Feature 1 */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-md bg-white flex items-center justify-center shadow-md">
            <img
              src={assets.Acc}
              alt="Access Contacts"
              className="w-[58px] h-[58px]"
            />
          </div>
          <span className="text-gray-800 text-sm sm:text-base text-center sm:text-left">
            <strong>Access to</strong> 700M+ Contacts
          </span>
        </div>

        {/* Feature 2 */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-md bg-white flex items-center justify-center shadow-md">
            <img
              src={assets.One}
              alt="Push to CRM"
              className="w-[38px] h-[40px]"
            />
          </div>
          <span className="text-gray-800 text-sm sm:text-base text-center sm:text-left">
            <strong>One click push</strong> to CRM
          </span>
        </div>

        {/* Feature 3 */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-md bg-white flex items-center justify-center shadow-md">
            <img
              src={assets.Cus}
              alt="Custom Field Mapping"
              className="w-[46px] h-[46px]"
            />
          </div>
          <span className="text-gray-800 text-sm sm:text-base text-center sm:text-left">
            <strong>Custom Field</strong> Mapping
          </span>
        </div>

        {/* Feature 4 */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-md bg-white flex items-center justify-center shadow-md">
            <img
              src={assets.Adv}
              alt="Advanced Waterfall"
              className="w-[40px] h-[40px]"
            />
          </div>
          <span className="text-gray-800 text-sm sm:text-base text-center sm:text-left">
            <strong>Advanced</strong> Waterfall Enrichment
          </span>
        </div>

      </div>
    </section>
  );
};

export default Features;
